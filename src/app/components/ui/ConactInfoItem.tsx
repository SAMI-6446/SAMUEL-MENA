

function ContactInfoItem({ info }: { info: any }) {
      const Icon = info.icon;
      const content = (
                  <div className="flex items-center gap-4 p-4 bg-slate-800/60 border border-slate-700/50 rounded-xl">
                    <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center">
                      <Icon className="text-cyan-400" size={20} />
                    </div>

                    <div>
                      <p className="text-sm text-slate-400">{info.label}</p>
                      <p className="text-white font-medium">{info.value}</p>
                    </div>
                  </div>
                );
    return info.href ? (
                  <a 
                    href={info.href} 
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block"
                  >
                    {content}
                  </a>
                ) : (
                  <div>{content}</div>
                );
        
}
export default ContactInfoItem;