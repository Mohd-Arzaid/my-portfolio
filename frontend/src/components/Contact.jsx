import { useRef, useState } from "react";
import { MailPlus, Nfc } from "lucide-react";
import Header from "@/common/Header";
import LeftSideBar from "@/common/LeftSideBar";

const Contact = () => {
  const [message, setMessage] = useState("");
  const form = useRef(null);

  const handleMessageChange = (event) => {
    setMessage(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(form.current);
    const name = formData.get("to_name");
    const email = formData.get("from_name");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:arzaid010103@gmail.com?subject=${encodeURIComponent(
      "Portfolio Contact"
    )}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="w-full max-w-[512px] mx-auto p-5 lg:p-0">
        <Header />
        <div
          className="flex justify-center items-center gap-5 flex-col"
          id="contact"
        >
          <h1 className="capitalize font-bold text-3xl relative tracking-wide">
            Contact Me{" "}
            <span className="text-6xl animate-pulse absolute bottom-0">.</span>
          </h1>
          <span className="font-normal text-sm text-center px-2">
            Shoot me an email if you want to connect! You can also find me on{" "}
            <a
              className="text-blue-500 font-bold"
              href="https://x.com/__Arzaid__"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>{" "}
            if that&apos;s more your speed.
          </span>
          <a
            href="mailto:arzaid010103@gmail.com?body=Hello"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-base font-medium break-all"
          >
            <MailPlus className="shrink-0" /> arzaid010103@gmail.com
          </a>
          <form
            className="flex flex-col w-full gap-4"
            autoComplete="off"
            ref={form}
            onSubmit={handleSubmit}
          >
            <div className="flex justify-center items-center flex-wrap gap-3 w-full">
              <input
                type="text"
                placeholder="Please Enter Your Full Name"
                className="duration-100 focus:border-black focus:outline-black flex-1 min-w-[12rem] border-2 rounded-lg p-3 border-black/40 bg-transparent"
                name="to_name"
                required
              />
              <input
                type="email"
                placeholder="Please Enter Your Email"
                className="duration-100 focus:border-black focus:outline-black flex-1 min-w-[12rem] border-2 rounded-lg p-3 border-black/40 bg-transparent"
                name="from_name"
                required
              />
            </div>
            <textarea
              placeholder="Enter Your Message"
              className="duration-100 focus:border-black focus:outline-black bg-transparent h-48 border-black/40 p-4 rounded-lg w-full flex-auto border-2"
              required
              autoComplete="off"
              name="message"
              value={message}
              onChange={handleMessageChange}
            ></textarea>
            <button
              type="submit"
              className="flex justify-center items-center gap-3 boxshadowbtn"
            >
              <Nfc />
              Contact
            </button>
          </form>
        </div>
      </div>
      <LeftSideBar />
    </div>
  );
};

export default Contact;
