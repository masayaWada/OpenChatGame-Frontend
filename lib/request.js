// request（開発終了・脆弱性の修正なし）の代わり。これまでの呼び方 request(options, callback) のまま axios で送る。
// 使っている形は { method, url, json: true } だけなので、その範囲に対応する。
const axios = require("axios");

module.exports = function request(options, callback) {
  axios({
    method: options.method || "GET",
    url: options.url,
    validateStatus: () => true, // request と同じく、4xx・5xx もエラーにしない
  }).then(
    (res) => callback(null, { statusCode: res.status, headers: res.headers, body: res.data }, res.data),
    (err) => callback(err, undefined, undefined)
  );
};
