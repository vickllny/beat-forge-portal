import type { LanguageCode } from "@/lib/i18n";

export type PolicyKey = "terms" | "privacy" | "refund";

type PolicySection = {
  heading: string;
  body: string;
};

type PolicyContent = {
  title: string;
  updatedAt: string;
  intro: string;
  sections: PolicySection[];
};

type PolicySet = Record<PolicyKey, PolicyContent>;

const englishPolicies: PolicySet = {
  terms: {
    title: "Terms of Service",
    updatedAt: "Last updated: May 7, 2026",
    intro: "These Terms govern your access to and use of Beat Forge AI, a web service for creating, managing, and exporting AI-assisted game music, loops, sound effects, metadata, and engine-ready audio packages.",
    sections: [
      { heading: "Service overview", body: "Beat Forge AI provides AI-assisted music generation, audio processing, asset library management, preview playback, downloads, engine export packages, credits, subscriptions, and account tools for game developers, indie studios, game jam teams, and creative teams." },
      { heading: "Eligibility and access", body: "The service is currently in limited availability and may use an allowlist. You must provide accurate account information, keep your login credentials secure, and ensure that any connected Google or GitHub account is controlled by you or your organization." },
      { heading: "Accounts and security", body: "You are responsible for activity under your account, including generated prompts, consumed credits, downloads, exports, and connected OAuth identities. If you believe your account has been compromised, contact support@beatsforge.cc as soon as possible." },
      { heading: "Acceptable use", body: "You may not misuse the service, probe or bypass access controls, interfere with infrastructure, upload or request illegal or abusive content, attempt to reverse engineer protected systems, resell access without permission, or use outputs in a way that violates law, platform rules, or third-party rights." },
      { heading: "Generated assets and license", body: "Generated assets may be used according to the plan, license, and export rights available to your account at the time of generation or download. You are responsible for reviewing whether a track, loop, sound effect, metadata file, or export package is suitable for your game, marketplace, platform, region, rating category, and publishing requirements." },
      { heading: "AI output limitations", body: "AI-generated output can be probabilistic and may contain errors, artifacts, similarities, or unexpected musical characteristics. Beat Forge AI does not guarantee that any generated asset is unique, error-free, accepted by every store or marketplace, or suitable for every commercial use case without your own review." },
      { heading: "Credits, plans, and subscriptions", body: "Credits, subscriptions, and feature limits may determine generation length, export formats, queue priority, commercial license availability, and package types. Unused credits, billing cycles, and plan benefits are governed by the pricing page, checkout terms, and refund policy in effect at purchase time." },
      { heading: "Payments and Paddle", body: "Payments may be processed by Paddle. Where Paddle acts as Merchant of Record, Paddle is responsible for payment processing, applicable sales tax or VAT handling, invoices, chargebacks, and certain buyer support obligations under Paddle's buyer terms and policies." },
      { heading: "Service availability", body: "We aim to keep the service reliable, but generation providers, object storage, databases, queues, payment providers, OAuth providers, and network services may occasionally be unavailable or degraded. We may modify, suspend, or discontinue parts of the service as the product evolves." },
      { heading: "Termination", body: "We may restrict or terminate access if an account violates these Terms, creates legal or security risk, abuses the service, or attempts to bypass commercial limits. You may stop using the service at any time." },
      { heading: "Contact", body: "For account, licensing, billing, payment, or service questions, contact support@beatsforge.cc. For Paddle-processed purchases, Paddle buyer support may also assist with payment-specific issues." },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updatedAt: "Last updated: May 7, 2026",
    intro: "This Privacy Policy explains what information Beat Forge AI collects, how we use it, and how infrastructure and payment providers may process it when you use the service.",
    sections: [
      { heading: "Information we collect", body: "We collect account information such as email, display name, user ID, authentication state, connected Google or GitHub provider identifiers, allowlist status, billing status, credit balance, generation requests, prompt parameters, generated asset metadata, download records, and operational logs." },
      { heading: "Content and generated assets", body: "Prompts, scene settings, moods, instruments, duration choices, generation status, output metadata, preview files, export files, and package metadata may be stored so that we can provide history, downloads, retries, license records, and engine-ready asset packages." },
      { heading: "How we use information", body: "We use information to authenticate users, enforce allowlist access, prevent abuse, create generation tasks, process audio, deliver downloads, manage credits and subscriptions, support billing, diagnose failures, secure the service, and improve product quality." },
      { heading: "Payments", body: "Payment details are handled by Paddle or another configured payment provider. Beat Forge AI may store order IDs, checkout IDs, item codes, subscription status, credit grants, payment status, billing cycle, and provider references, but we do not store full card numbers or card security codes." },
      { heading: "Service providers", body: "We may use infrastructure and processing providers for databases, cache, message queues, logs, object storage, email, OAuth login, payment processing, AI generation, audio processing, hosting, and analytics. Generated audio and export files may be stored in S3-compatible object storage." },
      { heading: "Cookies and local storage", body: "The web application may use browser storage to keep language preference, authentication tokens, session state, onboarding status, and client-side UI preferences. You can clear browser storage, but doing so may sign you out or reset preferences." },
      { heading: "Security", body: "We use access controls, authentication tokens, OAuth flows, operational logging, and infrastructure safeguards appropriate for the current product stage. No internet service can be guaranteed completely secure, so you should protect your account credentials and connected identity providers." },
      { heading: "Retention", body: "We retain account, order, credit, generation, asset, and operational records for as long as needed to provide the service, maintain download history, resolve disputes, prevent fraud, meet accounting or legal obligations, and improve reliability." },
      { heading: "Your choices", body: "You may request account, billing, or privacy support by contacting support@beatsforge.cc. Depending on your location, you may have rights to access, correct, delete, or restrict certain personal information, subject to verification and legal exceptions." },
      { heading: "International processing", body: "Because Beat Forge AI uses online infrastructure and third-party providers, information may be processed in countries other than your own. We rely on provider safeguards and contractual terms where applicable." },
      { heading: "Contact", body: "For privacy requests, account data questions, or security concerns, contact support@beatsforge.cc." },
    ],
  },
  refund: {
    title: "Refund Policy",
    updatedAt: "Last updated: May 7, 2026",
    intro: "This policy explains how refund requests are reviewed for Beat Forge AI credits, subscriptions, checkout purchases, and digital generation services.",
    sections: [
      { heading: "Digital service delivery", body: "Beat Forge AI provides digital credits, AI generation access, preview playback, generated audio files, metadata, license records, and engine export packages. Once credits are consumed, a generation is completed, or a downloadable export is delivered, the digital service has generally been performed." },
      { heading: "Eligible refund cases", body: "Refunds may be considered for duplicate charges, accidental purchases that have not been used, failed payment or checkout processing, inability to access a purchase due to a verified technical issue, or prolonged service unavailability that prevents reasonable use of a paid purchase." },
      { heading: "Generally non-refundable cases", body: "Consumed credits, completed generations, downloaded exports, substantially used subscription periods, marketplace rejection based on subjective review, dissatisfaction with a generated creative result, or failure to review plan limits before purchase are generally not refundable unless required by applicable law." },
      { heading: "Subscriptions", body: "Subscription access and recurring billing are tied to the selected billing cycle. If a subscription is cancelled, access normally continues until the end of the paid period unless otherwise stated at checkout or required by law. Partial-period refunds are reviewed case by case." },
      { heading: "Credit packs", body: "Unused credit packs may be reviewed for refund if requested promptly after purchase and before credits are consumed. Once credits are used to create tasks or exports, those consumed credits are normally not refundable." },
      { heading: "How to request a refund", body: "Email support@beatsforge.cc with your account email, order reference or checkout ID, purchase date, item purchased, and reason for the request. We may ask for logs, screenshots, or additional information to verify the issue and prevent abuse." },
      { heading: "Paddle purchases", body: "When Paddle processes a purchase as Merchant of Record, refund review, tax handling, payment reversal, chargeback handling, and buyer communication may be handled through Paddle's systems and policies. Paddle may appear on your bank or card statement." },
      { heading: "Refund timing", body: "Approved refunds are usually returned to the original payment method. Processing time depends on Paddle, your payment provider, card network, bank, and local payment rules, and may take several business days after approval." },
      { heading: "Abuse and disputes", body: "We may refuse refund requests connected to fraud, account abuse, repeated refund misuse, violation of the Terms of Service, or attempts to obtain generated assets without paying for delivered digital services." },
      { heading: "Legal rights", body: "Nothing in this policy limits any non-waivable consumer rights that may apply in your jurisdiction. If local law requires a different refund treatment, we will handle eligible requests accordingly." },
    ],
  },
};

const simplifiedChinesePolicies: PolicySet = {
  terms: {
    title: "服务条款",
    updatedAt: "最后更新：2026 年 5 月 7 日",
    intro: "本条款适用于 Beat Forge AI。Beat Forge AI 是面向游戏开发者的 AI 音乐、循环 BGM、音效、元数据和游戏引擎资源包生成、管理与导出服务。",
    sections: [
      { heading: "服务内容", body: "Beat Forge AI 提供 AI 音乐生成、音频处理、资源库管理、试听播放、文件下载、游戏引擎导出包、额度、订阅和账号管理等能力，主要服务于游戏开发者、独立团队、Game Jam 团队和创意工作室。" },
      { heading: "访问资格", body: "当前阶段产品可能采用白名单访问。你需要提供准确账号信息，妥善保管登录凭证，并确保绑定的 Google 或 GitHub 账号由你本人或你的组织合法控制。" },
      { heading: "账号与安全", body: "你需要对账号下发生的活动负责，包括 Prompt、生成任务、额度消耗、下载、导出和第三方账号绑定。如发现账号可能被盗用，请尽快联系 support@beatsforge.cc。" },
      { heading: "可接受使用", body: "不得滥用服务、探测或绕过访问控制、干扰基础设施、上传或请求违法/侵权/滥用内容、尝试逆向受保护系统、未经许可转售访问权，或以违反法律、平台规则及第三方权利的方式使用输出内容。" },
      { heading: "生成资源与授权", body: "生成资源可按照生成或下载时账号套餐、授权范围和导出权限使用。你需要自行确认音轨、循环、音效、元数据或导出包是否适合你的游戏、素材市场、发行平台、地区、评级和商业发布要求。" },
      { heading: "AI 输出限制", body: "AI 生成结果具有概率性，可能存在瑕疵、噪声、相似性或不符合预期的音乐特征。Beat Forge AI 不保证任何生成资源绝对唯一、无错误、被所有商店或素材市场接受，或无需人工审核即可适用于所有商业场景。" },
      { heading: "额度、套餐与订阅", body: "额度、订阅和功能限制可能影响生成时长、导出格式、队列优先级、商用授权和资源包类型。未使用额度、账期权益和套餐能力以购买时的价格页、结账条款和退款政策为准。" },
      { heading: "支付与 Paddle", body: "付款可能由 Paddle 处理。当 Paddle 作为 Merchant of Record 时，Paddle 负责支付处理、适用销售税或 VAT、发票、拒付及部分买家支持事项，并适用 Paddle 的买家条款和政策。" },
      { heading: "服务可用性", body: "我们会尽力保持服务稳定，但生成服务商、对象存储、数据库、队列、支付服务、OAuth 服务和网络基础设施可能出现不可用或性能下降。产品迭代过程中，我们可能调整、暂停或下线部分能力。" },
      { heading: "终止", body: "如账号违反本条款、造成法律或安全风险、滥用服务或绕过商业限制，我们可能限制或终止访问。你也可以随时停止使用本服务。" },
      { heading: "联系", body: "如需账号、授权、账单、支付或服务支持，请联系 support@beatsforge.cc。对于 Paddle 处理的购买，Paddle 买家支持也可能协助处理支付相关问题。" },
    ],
  },
  privacy: {
    title: "隐私政策",
    updatedAt: "最后更新：2026 年 5 月 7 日",
    intro: "本政策说明你使用 Beat Forge AI 时，我们会收集哪些信息、如何使用这些信息，以及基础设施和支付服务商可能如何处理相关信息。",
    sections: [
      { heading: "我们收集的信息", body: "我们会收集邮箱、显示名称、用户 ID、认证状态、已连接的 Google 或 GitHub 标识、白名单状态、账单状态、额度余额、生成请求、Prompt 参数、生成资源元数据、下载记录和运行日志。" },
      { heading: "内容与生成资源", body: "Prompt、场景设置、情绪、乐器、时长选择、生成状态、输出元数据、试听文件、导出文件和资源包元数据可能被保存，以便提供历史记录、下载、重试、授权记录和引擎资源包能力。" },
      { heading: "信息用途", body: "我们使用这些信息完成登录认证、白名单访问控制、防止滥用、创建生成任务、处理音频、提供下载、管理额度和订阅、支持账单、诊断故障、保护服务安全并改进产品质量。" },
      { heading: "支付", body: "支付信息由 Paddle 或其他配置的支付服务商处理。Beat Forge AI 可能保存订单号、checkout ID、商品代码、订阅状态、额度发放、支付状态、账期和支付渠道引用，但不会保存完整银行卡号或安全码。" },
      { heading: "服务商", body: "我们可能使用数据库、缓存、消息队列、日志、对象存储、邮件、OAuth 登录、支付处理、AI 生成、音频处理、托管和分析等基础设施与服务商。生成音频和导出文件可能存储在 S3 兼容对象存储中。" },
      { heading: "Cookie 与本地存储", body: "Web 应用可能使用浏览器存储保存语言偏好、认证 token、会话状态、新手引导状态和界面偏好。清除浏览器存储可能导致退出登录或偏好重置。" },
      { heading: "安全", body: "我们会使用访问控制、认证 token、OAuth 流程、运行日志和基础设施安全措施保护服务。任何互联网服务都无法保证绝对安全，因此你也需要保护账号密码和第三方登录账号。" },
      { heading: "保留期限", body: "我们会在提供服务、维护下载历史、解决争议、防止欺诈、满足会计或法律义务、提升可靠性所需期间保留账号、订单、额度、生成任务、资源和运行记录。" },
      { heading: "你的选择", body: "你可以通过 support@beatsforge.cc 请求账号、账单或隐私支持。根据你所在地区，你可能拥有访问、更正、删除或限制处理部分个人信息的权利，但需经过身份验证并受法律例外限制。" },
      { heading: "跨境处理", body: "由于 Beat Forge AI 使用在线基础设施和第三方服务商，信息可能在你所在国家或地区以外被处理。我们会在适用情况下依赖服务商安全措施和合同条款。" },
      { heading: "联系我们", body: "如有隐私请求、账号数据问题或安全疑虑，请联系 support@beatsforge.cc。" },
    ],
  },
  refund: {
    title: "退款政策",
    updatedAt: "最后更新：2026 年 5 月 7 日",
    intro: "本政策说明 Beat Forge AI 的额度、订阅、结账购买和数字生成服务如何审核退款请求。",
    sections: [
      { heading: "数字服务交付", body: "Beat Forge AI 提供数字额度、AI 生成访问、试听播放、生成音频文件、元数据、授权记录和引擎导出包。一旦额度被消耗、生成任务完成或可下载导出文件已交付，相关数字服务通常已完成履行。" },
      { heading: "可考虑退款的情况", body: "重复扣款、误购且未使用、支付或结账处理失败、因已验证技术问题无法访问购买内容，或服务长时间不可用导致无法合理使用已购买内容时，可以申请退款审核。" },
      { heading: "通常不退款的情况", body: "已消耗额度、已完成生成、已下载导出文件、已经实质使用的订阅周期、素材市场基于主观审核拒绝、对创意生成结果不满意，或购买前未查看套餐限制等情况，通常不予退款，法律另有要求的除外。" },
      { heading: "订阅", body: "订阅访问和周期扣费与所选账期绑定。取消订阅后，通常可使用至已付款周期结束，除非结账页面另有说明或法律另有要求。部分周期退款会按具体情况审核。" },
      { heading: "额度包", body: "未使用的额度包如在购买后及时申请且额度尚未消耗，可进入退款审核。一旦额度用于创建任务或导出，已消耗部分通常不予退款。" },
      { heading: "如何申请退款", body: "请邮件联系 support@beatsforge.cc，并提供账号邮箱、订单编号或 checkout ID、购买日期、购买项目和退款原因。为核实问题并防止滥用，我们可能要求提供日志、截图或其他信息。" },
      { heading: "Paddle 订单", body: "当 Paddle 作为 Merchant of Record 处理购买时，退款审核、税费处理、款项退回、拒付处理和买家沟通可能通过 Paddle 的系统和政策完成。银行或银行卡账单上可能显示 Paddle。" },
      { heading: "退款时间", body: "获批退款通常退回原支付方式。到账时间取决于 Paddle、支付服务商、卡组织、银行和本地支付规则，审批完成后可能仍需数个工作日。" },
      { heading: "滥用与争议", body: "如果退款请求涉及欺诈、账号滥用、重复退款滥用、违反服务条款，或试图在不支付已交付数字服务费用的情况下获取生成资源，我们可能拒绝退款。" },
      { heading: "法定权利", body: "本政策不限制你所在司法辖区可能适用的不可放弃消费者权利。如当地法律要求不同的退款处理方式，我们会按适用法律处理符合条件的请求。" },
    ],
  },
};

export function getPolicyContent(policy: PolicyKey, language: LanguageCode) {
  const policies = language === "zh-CN" ? simplifiedChinesePolicies : englishPolicies;
  return policies[policy] ?? englishPolicies[policy];
}

export const policyKeys: PolicyKey[] = ["terms", "privacy", "refund"];
