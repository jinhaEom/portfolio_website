import { FaGithub, FaBlog } from "react-icons/fa";
import { HiMail, HiPhone } from "react-icons/hi";

const contacts = [
  { icon: <HiMail />, label: "Email", value: "umjin98@naver.com", href: "mailto:umjin98@naver.com" },
  { icon: <HiPhone />, label: "Phone", value: "010-5118-4110", href: "tel:010-5118-4110" },
  { icon: <FaGithub />, label: "GitHub", value: "github.com/jinhaEom", href: "https://github.com/jinhaEom" },
  { icon: <FaBlog />, label: "Blog", value: "velog.io/@umjin98", href: "https://velog.io/@umjin98/posts" },
];

const Contact = () => (
  <section id="contact" className="section-padding bg-text text-white">
    <div className="container-max">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Contact</h2>
          <p className="mt-4 text-white/70 leading-relaxed">
            좌우명은 <span className="text-white font-semibold">"도태되지 말자"</span>입니다.
            <br />
            어제보다 더 나은 개발자가 되려고 매일 노력합니다. 읽어주셔서 감사합니다.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group rounded-xl border border-white/15 p-5 hover:border-white/50 transition-colors"
            >
              <div className="flex items-center gap-2 text-white/60 text-sm">
                {contact.icon}
                {contact.label}
              </div>
              <div className="mt-1 font-medium group-hover:underline">{contact.value}</div>
            </a>
          ))}
        </div>
      </div>

      <p className="mt-16 pt-6 border-t border-white/15 text-white/50 text-sm">© 엄진하 · Mobile App Developer</p>
    </div>
  </section>
);

export default Contact;
