export default {
  async fetch(request, env, ctx) {
    try {
      // 🧠 Compose your test email
      const email = {
        personalizations: [
          {
            to: [{ email: "app@swamiginstitute.com" }] // change if needed
          }
        ],
        from: {
          email: "noreply@swamiginstitute.com", // must match SPF domain
          name: "SwamiG Institute"
        },
        subject: "MailChannels Worker Test (Relay Endpoint)",
        content: [
          {
            type: "text/plain",
            value:
              "E ku orire!\n\nThis is a test email sent via Cloudflare Worker using the relay.mailchannels.net endpoint.\n\nIf you receive this, MailChannels is fully authorized for your domain.\n\n— SwamiG Institute"
          }
        ]
      };

      // 📨 Send via alternate MailChannels relay endpoint
      const res = await fetch("https://relay.mailchannels.net/tx/v1/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(email)
      });

      // 🧾 Log the full MailChannels response
      const responseText = await res.text();
      console.log("MailChannels Status:", res.status);
      console.log("MailChannels Response:", responseText);

      // 🧩 Return visible output to browser
      return new Response(
        `MailChannels returned status: ${res.status}\n\nResponse:\n${responseText}`,
        { headers: { "Content-Type": "text/plain" } }
      );
    } catch (err) {
      return new Response("Error: " + err.message, { status: 500 });
    }
  }
};
