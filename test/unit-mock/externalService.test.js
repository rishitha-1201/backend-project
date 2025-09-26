const nock = require('nock');
const axios = require('axios');

describe("External Service - Mock", () => {
  afterEach(() => nock.cleanAll());

  it("should mock an external API call", async () => {
    nock('https://thirdparty.example')
      .post('/send')
      .reply(200, { success: true, id: 'msg-1' });

    const res = await axios.post('https://thirdparty.example/send', { foo: "bar" });

    expect(res.data.success).toBe(true);
    expect(res.data.id).toBe("msg-1");
  });
});j
