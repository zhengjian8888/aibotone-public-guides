import {parseArgs} from "node:util";

const usage = `免费大模型 API 用量计算器

node tools/token-budget.mjs --quota 500000 --input 1000 --output 500

  --quota          同一周期的总 Token 额度，必填
  --input          单次输入 Token，必填
  --output         单次输出 Token，必填
  --reserve        留作缓冲的 Token，默认 0
  --requests-limit 同一周期的请求次数限制，可选
  --json           输出 JSON，数值以精确十进制字符串表示
  --help           显示说明
`;

function toCount(value, option) {
  if (value === undefined || !/^[0-9]+$/.test(value)) {
    throw new Error(`--${option} 必须是非负整数（不含千位分隔符）。`);
  }
  return BigInt(value);
}

function main() {
  const {values} = parseArgs({
    options: {
      quota: {type: "string"},
      input: {type: "string"},
      output: {type: "string"},
      reserve: {type: "string"},
      "requests-limit": {type: "string"},
      json: {type: "boolean"},
      help: {type: "boolean"},
    },
  });
  if (values.help) {
    process.stdout.write(usage);
    return;
  }

  const quota = toCount(values.quota, "quota");
  const input = toCount(values.input, "input");
  const output = toCount(values.output, "output");
  const reserve = toCount(values.reserve ?? "0", "reserve");
  const tokensPerRequest = input + output;
  if (tokensPerRequest === 0n) throw new Error("每次请求的输入和输出 Token 同时为 0，无法估算。");
  if (reserve > quota) throw new Error("预留量不能超过总额度。");

  const usableQuota = quota - reserve;
  const tokenLimitedRequests = usableQuota / tokensPerRequest;
  const requestLimit = values["requests-limit"] === undefined ? null : toCount(values["requests-limit"], "requests-limit");
  const requests = requestLimit !== null && requestLimit < tokenLimitedRequests ? requestLimit : tokenLimitedRequests;
  const unspentTokens = usableQuota - requests * tokensPerRequest;

  if (values.json) {
    const result = {quota, input, output, reserve, usableQuota, tokensPerRequest, requestLimit, requests, unspentTokens};
    console.log(JSON.stringify(result, (_, value) => typeof value === "bigint" ? value.toString() : value));
    return;
  }

  console.log(`理论请求次数：${requests}`);
  console.log(`每次请求：${tokensPerRequest} Token`);
  console.log(`扣除预留后可用：${usableQuota} Token`);
  console.log(`扣除估算消耗后剩余：${unspentTokens} Token（另有预留 ${reserve} Token）`);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  console.error("使用 --help 查看参数。");
  process.exitCode = 2;
}
