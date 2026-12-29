/*
 * Sable Lab | mihomo/override.js | 2026-12-29
 * Built: 2026-12-29 | Rules: https://fastly.jsdelivr.net/gh/sable-lab/rules@release
 * Note: Mihomo v1.19+ / FlClash v0.9.6+ (Concord) JS override.
 */
// --- 静态配置区域 ---

const ruleOptionsEnable = {
  "ai": true,
  "youtube": true,
  "googlefcm": true,
  "google": true,
  "github": true,
  "microsoft": true,
  "apple": true,
  "telegram": true,
  "twitter": true,
  "instagram": true,
  "steam": true,
  "epic": true,
  "xbox": true,
  "reddit": true,
  "twitch": true,
  "cloudflare": true,
  "pixiv": true,
  "emby": true,
  "spotify": true,
  "tiktok": true,
  "netflix": true,
  "pt": true,
  "nsfw": true,
  "adblock": true
};

const regionDefinitionsEnable = {
  "新加坡": true,
  "日本": true,
  "台湾省": true,
  "美国": true,
  "香港": true,
  "韩国": true,
  "英国": true,
  "欧洲": true,
  "低倍率节点": true,
  "高倍率节点": true
};

const excludeFilterEnable = true;

const excludeFilter = /群|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|国内|地址|频道|无法|说明|使用|提示|特别|访问|支持|教程|关注|更新|作者|加入|超时|收藏|福利|邀请|好友|失联|选择|剩余|公益|发布|DIZTNA|通路|登录|禁止|定时|渠道|牢记|永久|余额|阁下|本站|刷新|导航|⚠️|@|Expire|https?:\/\/|\.[cC][oO][mM](?:$|[^a-zA-Z0-9])/u;

// Tailscale 共存开关
const tailscaleEnable = true;

// Tailscale 控制面 TCP 按需代理（默认关闭）
const tailscaleProxyControl = false;

// 本地 / 私有定制扩展区（公共分发保持全空，可按需手改或注入）
// @custom-config-start
const customConfig = {
  "ruleOptionsEnable": {},
  "regionDefinitionsEnable": {},
  "aiAllowedRegions": null,
  "ipv6": null,
  "blockPrivateRelay": false,
  "directDomains": [],
  "prependRules": [],
  "hosts": {},
  "fakeIpFilter": [],
  "nameserverPolicy": {},
  "tunRouteExcludeAddress": [],
  "tailscale": {
    "enable": null,
    "proxyControl": null,
    "customDerpDomains": [],
    "customUdpPorts": []
  }
};
// @custom-config-end

// 补充直连域名
const extraDirectDomains = [
  "aactechnologies.com",
  "accotest.com",
  "agibot.com",
  "aikosolar.com",
  "aishi.com",
  "akcome.com",
  "antbms.com",
  "antong56.com",
  "aotecar.com",
  "apifox.net",
  "arctechsolar.com",
  "askpcb.com",
  "autowell.com",
  "bambulab.com",
  "bambulab.net",
  "baofengenergy.com",
  "bardese.com",
  "basicsemi.com",
  "betterfuse.com",
  "bielcrystal.com",
  "binglun.com",
  "blacksesame.com",
  "bochu.com",
  "bohui.com",
  "bole-machinery.com",
  "bonafilm.com",
  "botanee.com",
  "bwt-bj.com",
  "byd-electronics.com",
  "caixin.net",
  "camc-auto.com",
  "camel-battery.com",
  "capchem.com",
  "ccfgroup.com",
  "ceec-intl.com",
  "cem-instruments.com",
  "cgbchina.com",
  "chabaidao.com",
  "chaitin.net",
  "changan.net",
  "chintpower.com",
  "chipanalog.com",
  "chipsea.com",
  "chipways.com",
  "cnbm.com",
  "comen.com",
  "comtecsolar.com",
  "corun.com",
  "cpolar.top",
  "crystal-optech.com",
  "ctrip.net",
  "cxtc.com",
  "das-solar.com",
  "dayunmotor.com",
  "dazucnc.com",
  "deepway.com",
  "delongsteel.com",
  "delphilaser.com",
  "desaybattery.com",
  "desen.com",
  "dfac.com",
  "dfdchem.com",
  "dioo.com",
  "dongpeng.com",
  "dongyuechem.com",
  "dynanonic.com",
  "east-hope.com",
  "ecoflow.com",
  "egingpv.com",
  "enpower.com",
  "ep-ep.com",
  "everdisplay.com",
  "ewpt.com",
  "farasis.com",
  "feibolaser.com",
  "feishenrv.com",
  "fenghua-advanced.com",
  "fenghua-group.com",
  "flowus.com",
  "forehope-elec.com",
  "forwardx.com",
  "friendess.com",
  "fscut.com",
  "funengkeji.com",
  "gacgroup.com",
  "gainsil.com",
  "galanz.com",
  "galbot.com",
  "gd-pcb.com",
  "gloway.com",
  "goermicro.com",
  "goodwe-power.com",
  "gpushare.com",
  "greatwall-power.com",
  "guanghe.com",
  "guosen.com",
  "guoyao.com",
  "gzpcb.com",
  "gzport.com",
  "haid.com",
  "handeaxle.com",
  "hanhecable.com",
  "hanlaser.com",
  "hanscnc.com",
  "haohua.com",
  "hbclw.com",
  "heilan.com",
  "hemaikeji.com",
  "hengli-group.com",
  "henglihydraulic.com",
  "hengyi-group.com",
  "hesaitech.com",
  "hgtech.com",
  "hikmicrotech.com",
  "hithium.com",
  "hohem.com",
  "hopewind.com",
  "hosonic.com",
  "huarunwei.com",
  "huatiankeji.com",
  "huorong.com",
  "hwatsing.com",
  "hymson-laser.com",
  "icicle.com",
  "ickey.com",
  "ikd-china.com",
  "jianghai.com",
  "jianlonggroup.com",
  "jiepute.com",
  "jingce.com",
  "jinxin-fertility.com",
  "jlc-fa.com",
  "jolywood.com",
  "juhua-group.com",
  "kaifa.com",
  "kailh.com",
  "karlinmei.com",
  "katop.com",
  "kds-china.com",
  "kelun-biotech.com",
  "kexing.com",
  "kingbase.com",
  "koradior.com",
  "lansus.com",
  "lcs-cert.com",
  "leaptonenergy.com",
  "leisai.com",
  "lenovocloud.com",
  "lepu-group.com",
  "liancheng-pump.com",
  "ligao.com",
  "ligoo.com",
  "lihe-tech.com",
  "limxdynamics.com",
  "lizhonggroup.com",
  "locyanfrp.com",
  "luxshare-tech.com",
  "macro-china.com",
  "mantall.com",
  "maxphotonics.com",
  "meanwell-china.com",
  "mefrp.com",
  "megmeet.com",
  "meigsmart.com",
  "mgi-tech.com",
  "microport.com",
  "micsig.com",
  "mls-lighting.com",
  "moco.com",
  "moon-tech.com",
  "moondroplab.com",
  "moore-threads.com",
  "nangang.com",
  "narigroup.com",
  "natcross.com",
  "naura.com",
  "ncepower.com",
  "newpearl.com",
  "ofilm.com",
  "olympicpcb.com",
  "ones.ai",
  "opple.com",
  "orientalsemi.com",
  "paracloud.com",
  "peric718.com",
  "pgybox.com",
  "primarius-tech.com",
  "prinxchengshan.com",
  "putailai.com",
  "qdc.com",
  "qifancable.com",
  "qingshan.com",
  "qingtegroup.com",
  "qkmtech.com",
  "re-fire.com",
  "redbullchina.com",
  "remegen.com",
  "renacpower.com",
  "renben.com",
  "renesola.com",
  "rokae.com",
  "rongsheng.com",
  "ruipu.com",
  "run-ic.com",
  "saic-hongyan.com",
  "sanan-ic.com",
  "sctf-crystal.com",
  "selectdb.com",
  "semidrive.com",
  "semipower.com",
  "semir.net",
  "senior798.com",
  "senodia.com",
  "sewind.com",
  "sfere-elec.com",
  "shacman.com",
  "shangmei.com",
  "shenzhouintl.com",
  "shimo.net",
  "shoto-battery.com",
  "shpcb.com",
  "silanwei.com",
  "silergy.com",
  "simpcare.com",
  "simtone.com",
  "sinexcel.com",
  "sinoboom.com",
  "sinofuse.com",
  "sinopower.com",
  "sirui.com",
  "skshu.com",
  "skyworth.net",
  "slkormicro.com",
  "smsl-audio.com",
  "solargiga.com",
  "sprocomm.com",
  "standard-robots.com",
  "starrocks.com",
  "steelhome.com",
  "stellarfrp.top",
  "suanlix.com",
  "sungrowpower.com",
  "sunny-group.com",
  "sunpaper.com",
  "sunshinepcb.com",
  "suntakpcb.com",
  "sunwinbus.com",
  "suofeiya-group.com",
  "sxdq.com",
  "szclou.com",
  "talesun.com",
  "tanchjim.com",
  "tangshanport.com",
  "tankeblue.com",
  "tanway.com",
  "tcabtech.com",
  "tengen-electric.com",
  "three-squirrels.com",
  "tiannenggroup.com",
  "tinci.com",
  "tinno.com",
  "tolybread.com",
  "tongding.com",
  "totolink.com",
  "tpv-tech.com",
  "trunk.tech",
  "tteb.com",
  "tw-solar.com",
  "usiglobal.com",
  "uugreenpower.com",
  "uwlaser.com",
  "vcta-aoi.com",
  "victor-meter.com",
  "vidu.com",
  "vidu.studio",
  "vision-batt.com",
  "visionox.com",
  "wahaha.com",
  "wasion.com",
  "we-con.com",
  "weihangrv.com",
  "weilong.com",
  "x-epic.com",
  "xduoo.com",
  "xiangfenghua.com",
  "xiaoyuzhou.com",
  "xingfa.com",
  "xinje.com",
  "xinxingrv.com",
  "xsky.com",
  "yanfeng.com",
  "yeston.com",
  "yidao.com",
  "yiling.com",
  "youibot.com",
  "yunnangreen.com",
  "yuque.net",
  "zc-rubber.com",
  "zdtco.com",
  "zhaoyichuangxin.com",
  "zhende.com",
  "zhenhuaxing.com",
  "zhida.com",
  "zhong-an.com",
  "zhonghuan.com",
  "zhongyi-tech.com",
  "zjpcb.com",
  "zmj.com",
  "ztesoft.com",
  "zttcable.com",
  "zwz-bearing.com"
];

// 酷安去广告域名（供 adblock 服务的 inline provider 使用）
const coolapkAdDomains = [
  "dgstatic.jd.com",
  "mktm.jd.com",
  "dg.k.jd.com",
  "yumao.puata.info",
  "api-access.pangolin-sdk-toutiao.com",
  "baichuan-sdk.alicdn.com",
  "log-api.pangolin-sdk-toutiao.com",
  "applog.uc.cn",
  "adashbc.ut.taobao.com",
  "adashxgc.ut.taobao.com",
  "mssdk.volces.com",
  "gromore.pangolin-sdk-toutiao.com",
  "zijieapi.com",
  "unioncom.cc",
  "telecome.cn",
  "tnc3-alisc1.zijieapi.com",
  "lf-cdn-tos.bytescm.com",
  "mon.zijieapi.com",
  "utoken.umeng.com",
  "pangolin-sdk-toutiao1.com",
  "shuzilm.cn",
  "toblog.ctobsnssdk.com",
  "adim.pinduoduo.com",
  "pangolin-sdk-toutiao-b.com",
  "pangolin.snssdk.com",
  "pglstatp-toutiao.com",
  "ulogs.umengcloud.com",
  "ulogs.umeng.com",
  "safebrowsing.urlsec.qq.com",
  "mum.hzchengdun.com",
  "adsmind.gdtimg.com",
  "guid.tpns.tencent.com",
  "sdk.e.qq.com",
  "cnlogs.umengcloud.com",
  "access1.tpns.tencent.com",
  "global-iuni.checktrustworthiness.com",
  "mi.gdt.qq.com",
  "log.tpns.tencent.com",
  "webcast-open.douyin.com",
  "toblog.volceapplog.com",
  "vod-license-m.volccdn.com",
  "klink.volceapplog.com",
  "tobapplog.volceapplog.com",
  "vod-license-b.volccdn.com"
];

// Steam 国内 CDN 域名（供 steamcn inline provider 使用）
const steamCnDomains = [
  "csgo.wmsj.cn",
  "dl.steam.clngaa.com",
  "dl.steam.ksyna.com",
  "dota2.wmsj.cn",
  "st.dl.bscstorage.net",
  "st.dl.eccdnx.com",
  "st.dl.pinyuncloud.com",
  "steampipe.steamcontent.tnkjmec.com",
  "steampowered.com.8686c.com",
  "steamstatic.com.8686c.com",
  "wmsjsteam.com",
  "xz.pphimalayanrt.com",
  "+.cm.steampowered.com",
  "+.steamchina.com",
  "+.steamcontent.com",
  "+.steamserver.net"
];

// --- [spec] 规则、地区、策略组与网络基线 ---

const highRateRegex = /(?:[*×✕✖⨉]|(?<![a-zA-Z\d])[xX])\s*(?:1\.0*[1-9]\d*|(?:[2-9]|[1-9]\d+)(?:\.\d+)?)(?![\d.a-zA-Z])|(?<![\d.])(?:1\.0*[1-9]\d*|(?:[2-9]|[1-9]\d+)(?:\.\d+)?)\s*(?:倍|[*×✕✖⨉]|[xX](?![a-zA-Z\d]))/u;

const regionDefinitions = [
  {
    name: "新加坡",
    regex: /🇸🇬|新加坡|狮城|(?<![a-zA-Z])SG(?![a-zA-Z])|[Ss]ingapore/,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Singapore.png",
  },
  {
    name: "日本",
    regex: /🇯🇵|日本|(?<![a-zA-Z])JP(?![a-zA-Z])|[Jj]apan/,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Japan.png",
  },
  {
    name: "台湾省",
    regex: /🇹🇼|台湾|台灣|臺灣|(?<![a-zA-Z])TW(?![a-zA-Z])|[Tt]aiwan/,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Taiwan.png",
  },
  {
    name: "美国",
    regex: /🇺🇸|美|(?<![a-zA-Z])USA?(?![a-zA-Z])|[Aa]merica|[Uu]nited\s*[Ss]tates/,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/United_States.png",
  },
  {
    name: "香港",
    regex: /🇭🇰|港|(?<![a-zA-Z])HK(?![a-zA-Z])|[Hh]ong\s*[Kk]ong/,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Hong_Kong.png",
  },
  {
    name: "韩国",
    regex: /🇰🇷|韩国|韓國|首尔|首爾|春川|(?<![a-zA-Z])KR(?![a-zA-Z])|[Kk]orea/,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Korea.png",
  },
  {
    name: "英国",
    regex: /🇬🇧|英国|英國|伦敦|倫敦|(?<![a-zA-Z])UK(?![a-zA-Z])|[Bb]ritain|[Uu]nited\s*[Kk]ingdom|[Ll]ondon/,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/United_Kingdom.png",
  },
  {
    name: "欧洲",
    regex: /🇪🇺|🇩🇪|🇫🇷|🇳🇱|🇨🇭|🇸🇪|🇮🇹|🇪🇸|🇮🇪|🇵🇱|欧洲|歐洲|德国|德國|法兰克福|法国|法國|巴黎|荷兰|荷蘭|阿姆斯特丹|瑞士|瑞典|意大利|西班牙|爱尔兰|(?<![a-zA-Z])(?:DE|FR|NL)(?![a-zA-Z])|[Gg]ermany|[Ff]rance|[Nn]etherlands|[Ff]rankfurt|[Ee]urope/,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/European_Union.png",
  },
  {
    name: "低倍率节点",
    regex: /^(?!.*(?:剩|期|客户端|软件)).*(?:(?<!\d)0\.[0-5]|下载|低倍)/,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Available_1.png",
  },
  {
    name: "高倍率节点",
    regex: highRateRegex,
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Airport.png",
  },
];

const otherRegionMeta = {
  "name": "其他节点",
  "icon": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/World_Map.png"
};

const builtInDirectProxies = [
  {
    "name": "🇨🇳 直连 | IPv4优先",
    "type": "direct",
    "ip-version": "ipv4-prefer"
  },
  {
    "name": "🇨🇳 直连 | IPv6优先",
    "type": "direct",
    "ip-version": "ipv6-prefer"
  },
  {
    "name": "🇨🇳 直连 | 双栈",
    "type": "direct"
  }
];

const groupIcons = {
  "auto": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Auto.png",
  "fallback": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Available.png",
  "loadBalance": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Round_Robin.png",
  "other": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/World_Map.png",
  "proxy": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Proxy.png",
  "direct": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/China_Map.png",
  "global": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Global.png"
};

const baseCoreOptions = {
  "allow-lan": true,
  "ipv6": true,
  "bind-address": "*",
  "unified-delay": true,
  "tcp-concurrent": true,
  "keep-alive-idle": 600,
  "keep-alive-interval": 60,
  "find-process-mode": "strict",
  "profile": {
    "store-selected": true,
    "store-fake-ip": true
  }
};

const selectBaseOption = {
  "interval": 0,
  "timeout": 3000,
  "url": "https://cp.cloudflare.com/generate_204",
  "lazy": true,
  "max-failed-times": 3,
  "type": "select",
  "hidden": false
};

const urlTestBaseOption = {
  "interval": 600,
  "timeout": 3000,
  "url": "https://cp.cloudflare.com/generate_204",
  "lazy": true,
  "max-failed-times": 3,
  "type": "url-test",
  "tolerance": 100,
  "icon": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Auto.png",
  "hidden": true
};

const loadBalanceBaseOption = {
  "interval": 600,
  "timeout": 3000,
  "url": "https://cp.cloudflare.com/generate_204",
  "lazy": true,
  "max-failed-times": 3,
  "type": "load-balance",
  "strategy": "sticky-sessions",
  "icon": "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Round_Robin.png",
  "hidden": true
};

const baseRules = [
  "RULE-SET,private,直连",
  "RULE-SET,private_ip,直连,no-resolve",
  "PROCESS-NAME-REGEX,(?i)^(fluxdown[a-z0-9_-]*|motrix|qbittorrent[a-z0-9_-]*|transmission[a-z0-9_-]*|deluge[a-z0-9_-]*|bitcomet[a-z0-9_-]*|utorrent|bittorrent|webtorrent[a-z0-9_-]*|tixati|biglybt|picotorrent|rtorrent|rqbit|aria2c?|gopeed|thunder(vip)?|folx|baidunetdisk[a-z0-9_-]*|weiyun|quarkclouddrive|adrive|downloadservice|downloadsdkserver|nvcontainer)(\\.exe)?$,直连",
  "PROCESS-NAME-REGEX,(?i)^(parsec(d)?|moonlight|sunshine|rustdesk|todesk(_service)?|sunloginclient|orayremotedesktop|syncthing|localsend(_app)?|wemeet(app)?|tencentmeeting)(\\.exe)?$,直连",
  "PROCESS-NAME-REGEX,(?i)^((WeChat|Weixin)(\\.exe)?|com\\.tencent\\.mm)$,直连",
  "RULE-SET,public_tracker,直连",
  "RULE-SET,games_cn,直连",
  "RULE-SET,nvidia_cn,直连",
  "RULE-SET,cloudflare_cn,直连",
  "RULE-SET,apple_cn,直连",
  "RULE-SET,microsoft_cn,直连",
  "RULE-SET,steamcn,直连",
  "DOMAIN,fsend.cn,直连",
  "RULE-SET,extra_cn,直连"
];

const fallbackRules = [
  "RULE-SET,gfw,默认代理",
  "RULE-SET,cn,直连",
  "RULE-SET,cn_additional,直连",
  "RULE-SET,cn_ip,直连",
  "RULE-SET,private_ip,直连",
  "MATCH,默认代理"
];

const baseRuleProviders = {
  nvidia_cn: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/nvidia_cn.mrs",
    path: "./ruleset/nvidia@cn.mrs",
  },
  games_cn: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/games_cn.mrs",
    path: "./ruleset/category-games@cn.mrs",
  },
  private: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/private.mrs",
    path: "./ruleset/private.mrs",
  },
  private_ip: {
    type: "http",
    interval: 86400,
    behavior: "ipcidr",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/private_ip.mrs",
    path: "./ruleset/private_ip.mrs",
  },
  gfw: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/gfw.mrs",
    path: "./ruleset/gfw.mrs",
  },
  cn_additional: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/cn_additional.mrs",
    path: "./ruleset/cn-additional-list.mrs",
  },
  cn: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/cn.mrs",
    path: "./ruleset/cn.mrs",
  },
  cn_ip: {
    type: "http",
    interval: 86400,
    behavior: "ipcidr",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/cn_ip.mrs",
    path: "./ruleset/cn_ip.mrs",
  },
  cloudflare_cn: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/cloudflare_cn.mrs",
    path: "./ruleset/cloudflare_cn.mrs",
  },
  apple_cn: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/apple_cn.mrs",
    path: "./ruleset/apple@cn.mrs",
  },
  microsoft_cn: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/microsoft_cn.mrs",
    path: "./ruleset/microsoft@cn.mrs",
  },
  public_tracker: {
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/public_tracker.mrs",
    path: "./ruleset/public_tracker.mrs",
  },
  steamcn: {
    type: "inline",
    behavior: "domain",
    payload: steamCnDomains,
  },
};

const serviceConfigs = [
  {
    key: "ai",
    name: "AI",
    proxyMode: "ai",
    providers: {
      ai: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/ai.mrs",
        path: "./ruleset/ai.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/ChatGPT.png",
    rules: [
      "RULE-SET,ai,AI",
      "DOMAIN,anthropic.auth0.com,AI",
      "DOMAIN,anthropic-com.ghost.io,AI",
      "DOMAIN,anthropic.com.cdn.cloudflare.net,AI",
      "DOMAIN-SUFFIX,statsigapi.net,AI",
      "DOMAIN,browser-intake-us5-datadoghq.com,AI",
      "DOMAIN-SUFFIX,sentry.io,AI",
      "DOMAIN-SUFFIX,intercom.io,AI",
      "DOMAIN-SUFFIX,intercomcdn.com,AI",
      "DOMAIN,cdn.usefathom.com,AI",
      "DOMAIN-SUFFIX,augmentcode.com,AI",
      "DOMAIN,aiplatform.googleapis.com,AI",
      "DOMAIN-SUFFIX,cognition.ai,AI",
      "DOMAIN-SUFFIX,fireworks.ai,AI",
      "DOMAIN-SUFFIX,together.ai,AI",
      "DOMAIN-SUFFIX,together.xyz,AI",
      "DOMAIN-SUFFIX,sambanova.ai,AI",
      "DOMAIN-SUFFIX,fal.ai,AI",
      "DOMAIN-SUFFIX,replicate.com,AI",
      "DOMAIN-SUFFIX,ampcode.com,AI",
      "DOMAIN-SUFFIX,factory.ai,AI",
      "DOMAIN-SUFFIX,runwayml.com,AI",
      "DOMAIN-SUFFIX,udio.com,AI",
      "DOMAIN-SUFFIX,pika.art,AI",
      "DOMAIN-SUFFIX,character.ai,AI",
      "DOMAIN,copilot.github.com,AI",
    ],
  },
  {
    key: "youtube",
    name: "YouTube",
    providers: {
      youtube: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/youtube.mrs",
        path: "./ruleset/youtube.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/YouTube.png",
    rules: [
      "AND,((NETWORK,UDP),(DST-PORT,443),(RULE-SET,youtube)),REJECT",
      "RULE-SET,youtube,YouTube",
    ],
  },
  {
    key: "googlefcm",
    name: "FCM",
    proxyMode: "directfirst",
    providers: {
      googlefcm: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/googlefcm.mrs",
        path: "./ruleset/googlefcm.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Google.png",
    rules: [
      "RULE-SET,googlefcm,FCM",
    ],
  },
  {
    key: "google",
    name: "Google",
    providers: {
      google: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/google.mrs",
        path: "./ruleset/google.mrs",
      },
      google_ip: {
        type: "http",
        interval: 86400,
        behavior: "ipcidr",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/google_ip.mrs",
        path: "./ruleset/google_ip.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Google_Search.png",
    rules: [
      "RULE-SET,google,Google",
    ],
    ipRules: [
      "RULE-SET,google_ip,Google,no-resolve",
    ],
  },
  {
    key: "github",
    name: "GitHub",
    providers: {
      github: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/github.mrs",
        path: "./ruleset/github.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/GitHub.png",
    rules: [
      "RULE-SET,github,GitHub",
    ],
  },
  {
    key: "microsoft",
    name: "Microsoft",
    proxyMode: "directfirst",
    providers: {
      microsoft: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/microsoft.mrs",
        path: "./ruleset/microsoft.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Microsoft.png",
    rules: [
      "RULE-SET,microsoft,Microsoft",
    ],
  },
  {
    key: "apple",
    name: "Apple",
    proxyMode: "directfirst",
    providers: {
      apple: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/apple.mrs",
        path: "./ruleset/apple.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Apple.png",
    rules: [
      "RULE-SET,apple,Apple",
    ],
  },
  {
    key: "telegram",
    name: "Telegram",
    providers: {
      telegram: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/telegram.mrs",
        path: "./ruleset/telegram.mrs",
      },
      telegram_ip: {
        type: "http",
        interval: 86400,
        behavior: "ipcidr",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/telegram_ip.mrs",
        path: "./ruleset/telegram_ip.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Telegram.png",
    rules: [
      "RULE-SET,telegram,Telegram",
    ],
    ipRules: [
      "RULE-SET,telegram_ip,Telegram,no-resolve",
    ],
  },
  {
    key: "cloudflare",
    name: "Cloudflare",
    providers: {
      cloudflare: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/cloudflare.mrs",
        path: "./ruleset/cloudflare.mrs",
      },
      cloudflare_ip: {
        type: "http",
        interval: 86400,
        behavior: "ipcidr",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/cloudflare_ip.mrs",
        path: "./ruleset/cloudflare_ip.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Cloudflare.png",
    rules: [
      "RULE-SET,cloudflare,Cloudflare",
    ],
    ipRules: [
      "RULE-SET,cloudflare_ip,Cloudflare,no-resolve",
    ],
  },
  {
    key: "pixiv",
    name: "Pixiv",
    providers: {
      pixiv: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/pixiv.mrs",
        path: "./ruleset/pixiv.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/pixiv.png",
    rules: [
      "RULE-SET,pixiv,Pixiv",
      "PROCESS-NAME,com.perol.pixez,Pixiv",
      "PROCESS-NAME,com.perol.play.pixez,Pixiv",
    ],
  },
  {
    key: "steam",
    name: "Steam",
    providers: {
      steam: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/steam.mrs",
        path: "./ruleset/steam.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Steam.png",
    rules: [
      "RULE-SET,steam,Steam",
    ],
  },
  {
    key: "epic",
    name: "Epic",
    proxyMode: "directfirst",
    providers: {
      epicgames: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/epicgames.mrs",
        path: "./ruleset/epicgames.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Epic_Games.png",
    rules: [
      "RULE-SET,epicgames,Epic",
    ],
  },
  {
    key: "xbox",
    name: "Xbox",
    proxyMode: "directfirst",
    providers: {
      xbox: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/xbox.mrs",
        path: "./ruleset/xbox.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Xbox.png",
    rules: [
      "RULE-SET,xbox,Xbox",
    ],
  },
  {
    key: "reddit",
    name: "Reddit",
    providers: {
      reddit: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/reddit.mrs",
        path: "./ruleset/reddit.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/reddit.png",
    rules: [
      "RULE-SET,reddit,Reddit",
    ],
  },
  {
    key: "twitch",
    name: "Twitch",
    providers: {
      twitch: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/twitch.mrs",
        path: "./ruleset/twitch.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Twitch.png",
    rules: [
      "RULE-SET,twitch,Twitch",
      "DOMAIN-KEYWORD,twitch,Twitch",
    ],
  },
  {
    key: "twitter",
    name: "Twitter",
    providers: {
      twitter: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/twitter.mrs",
        path: "./ruleset/twitter.mrs",
      },
      twitter_ip: {
        type: "http",
        interval: 86400,
        behavior: "ipcidr",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/twitter_ip.mrs",
        path: "./ruleset/twitter_ip.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Twitter.png",
    rules: [
      "RULE-SET,twitter,Twitter",
    ],
    ipRules: [
      "RULE-SET,twitter_ip,Twitter,no-resolve",
    ],
  },
  {
    key: "instagram",
    name: "Instagram",
    providers: {
      instagram: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/instagram.mrs",
        path: "./ruleset/instagram.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Instagram.png",
    rules: [
      "RULE-SET,instagram,Instagram",
    ],
  },
  {
    key: "emby",
    name: "Emby",
    providers: {
      emby: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/emby.mrs",
        path: "./ruleset/emby.mrs",
      },
      emby_ip: {
        type: "http",
        interval: 86400,
        behavior: "ipcidr",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/emby_ip.mrs",
        path: "./ruleset/emby_ip.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Emby.png",
    rules: [
      "RULE-SET,emby,Emby",
      "DOMAIN-KEYWORD,emby,Emby",
    ],
    ipRules: [
      "RULE-SET,emby_ip,Emby,no-resolve",
    ],
  },
  {
    key: "spotify",
    name: "Spotify",
    proxyMode: "direct",
    providers: {
      spotify: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/spotify.mrs",
        path: "./ruleset/spotify.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Spotify.png",
    rules: [
      "RULE-SET,spotify,Spotify",
    ],
  },
  {
    key: "tiktok",
    name: "TikTok",
    proxyMode: "non_hk",
    providers: {
      tiktok: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/tiktok.mrs",
        path: "./ruleset/tiktok.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/TikTok.png",
    rules: [
      "RULE-SET,tiktok,TikTok",
    ],
  },
  {
    key: "netflix",
    name: "Netflix",
    providers: {
      netflix: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/netflix.mrs",
        path: "./ruleset/netflix.mrs",
      },
      netflix_ip: {
        type: "http",
        interval: 86400,
        behavior: "ipcidr",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/netflix_ip.mrs",
        path: "./ruleset/netflix_ip.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Netflix.png",
    rules: [
      "RULE-SET,netflix,Netflix",
    ],
    ipRules: [
      "RULE-SET,netflix_ip,Netflix,no-resolve",
    ],
  },
  {
    key: "pt",
    name: "PT",
    proxyMode: "directfirst",
    providers: {
      pt: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/pt.mrs",
        path: "./ruleset/pt.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Download.png",
    rules: [
      "RULE-SET,pt,PT",
    ],
  },
  {
    key: "nsfw",
    name: "NSFW",
    providers: {
      nsfw: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/nsfw.mrs",
        path: "./ruleset/nsfw.mrs",
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Pornhub_1.png",
    rules: [
      "RULE-SET,nsfw,NSFW",
    ],
  },
  {
    key: "adblock",
    name: "广告拦截",
    proxyMode: "reject",
    providers: {
      adblockmihomolite: {
        type: "http",
        interval: 86400,
        behavior: "domain",
        format: "mrs",
        url: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/mrs/adblockmihomolite.mrs",
        path: "./ruleset/adblockmihomolite.mrs",
      },
      coolapk_ads: {
        type: "inline",
        behavior: "domain",
        payload: coolapkAdDomains,
      },
    },
    icon: "https://fastly.jsdelivr.net/gh/sable-lab/rules@release/icons/Advertising.png",
    rules: [
      "RULE-SET,adblockmihomolite,广告拦截",
      "RULE-SET,coolapk_ads,广告拦截",
    ],
  },
];

const disallowedSubscriptionKeys = [
  "external-controller",
  "external-controller-tls",
  "external-controller-unix",
  "external-controller-pipe",
  "external-ui",
  "external-ui-name",
  "external-ui-url",
  "secret",
  "sub-rules",
  "tunnels",
  "compose"
];

const commonPublicDnsRegex = /(?:^|[^0-9a-f.:])(?:223\.5\.5\.5|223\.6\.6\.6|119\.29\.29\.29|114\.114\.114\.114|180\.76\.76\.76|1\.12\.12\.12|120\.53\.53\.53|1\.1\.1\.1|1\.0\.0\.1|8\.8\.8\.8|8\.8\.4\.4)(?:$|[^0-9.])|alidns|doh\.pub|dot\.pub|dns\.baidu|dns\.google|cloudflare-dns|dns\.cloudflare\.com|^system(?:#|$)/i;

const chinaDNS = [
  "https://dns.alidns.com/dns-query#DIRECT",
  "https://doh.pub/dns-query#DIRECT"
];

const foreignDNS = [
  "https://dns.cloudflare.com/dns-query#默认代理",
  "https://dns.google/dns-query#默认代理"
];

const builtInHosts = {
  "dns.alidns.com": [
    "223.5.5.5",
    "223.6.6.6",
    "2400:3200::1",
    "2400:3200:baba::1"
  ],
  "doh.pub": [
    "1.12.12.12",
    "120.53.53.53"
  ],
  "dns.cloudflare.com": [
    "1.1.1.1",
    "1.0.0.1",
    "2606:4700:4700::1111",
    "2606:4700:4700::1001"
  ],
  "dns.google": [
    "8.8.8.8",
    "8.8.4.4",
    "2001:4860:4860::8888",
    "2001:4860:4860::8844"
  ],
  "services.googleapis.cn": [
    "services.googleapis.com"
  ],
  "+.mcdn.bilivideo.com": [
    "0.0.0.0",
    "::"
  ],
  "+.mcdn.bilivideo.cn": [
    "0.0.0.0",
    "::"
  ]
};

const cnDirectDnsProviders = [
  "cn",
  "cn_additional",
  "extra_cn",
  "apple_cn",
  "microsoft_cn",
  "cloudflare_cn",
  "games_cn",
  "nvidia_cn",
  "steamcn",
  "public_tracker"
];

const fakeIpFilterPrefix = [
  "rule-set:private",
  "rule-set:cn",
  "rule-set:public_tracker"
];

const fakeIpFilterStatic = [
  "+.msftconnecttest.com",
  "+.msftncsi.com",
  "connectivitycheck.gstatic.com",
  "connectivitycheck.platform.hicloud.com",
  "connect.rom.miui.com",
  "captive.apple.com",
  "+.pool.ntp.org",
  "time.*.com",
  "time.*.gov",
  "time.*.apple.com",
  "time-ios.apple.com",
  "+.xboxlive.com",
  "+.srv.nintendo.net",
  "+.stun.playstation.net",
  "stun.*.*",
  "stun.*.*.*",
  "+.local",
  "+.home.arpa",
  "+.lan",
  "localhost.ptlogin2.qq.com",
  "localhost.sec.qq.com",
  "localhost.work.weixin.qq.com",
  "+.bilibili.com",
  "+.bilivideo.com",
  "+.hdslb.com",
  "+.apple.com"
];

const baseDnsConfig = {
  "enable": true,
  "ipv6": true,
  "listen": "127.0.0.1:1053",
  "cache-algorithm": "arc",
  "use-hosts": true,
  "use-system-hosts": true,
  "enhanced-mode": "fake-ip",
  "fake-ip-range": "198.18.0.1/16",
  "fake-ip-range6": "fc00::/18",
  "default-nameserver": [
    "223.5.5.5",
    "119.29.29.29"
  ],
  "direct-nameserver": [
    "223.5.5.5",
    "119.29.29.29"
  ],
  "direct-nameserver-follow-policy": true
};

const ntpConfig = {
  "enable": true,
  "write-to-system": false,
  "server": "ntp.aliyun.com",
  "port": 123,
  "interval": 60
};

const snifferConfig = {
  "enable": true,
  "force-dns-mapping": true,
  "parse-pure-ip": false,
  "override-destination": true,
  "sniff": {
    "TLS": {
      "ports": [
        443,
        8443
      ]
    },
    "HTTP": {
      "ports": [
        80,
        "8080-8880"
      ],
      "override-destination": true
    },
    "QUIC": {
      "ports": [
        443,
        8443
      ]
    }
  },
  "force-domain": [
    "+.google.com",
    "+.googleapis.com",
    "+.youtube.com"
  ],
  "skip-domain": [
    "Mijia Cloud",
    "+.push.apple.com"
  ]
};

const tunBaseConfig = {
  "enable": true,
  "auto-route": true,
  "strict-route": true,
  "auto-redirect": true,
  "auto-detect-interface": true,
  "dns-hijack": [
    "udp://any:53",
    "tcp://any:53"
  ]
};

const tailscaleSpec = {
  "ipv4Cidr": "100.64.0.0/10",
  "ipv6Cidr": "fd7a:115c:a1e0::/48",
  "controlCidr": "192.200.0.0/24",
  "controlDomainSuffix": "tailscale.com",
  "wgSrcPort": 41641,
  "processRegex": "(?i)^(Tailscale|io\\.tailscale\\.ipn\\.macsys\\.network-extension|IPNExtension|tailscaled|tailscale-ipn)(\\.exe)?$",
  "magicDns": {
    "domain": "+.ts.net",
    "suffix": "ts.net",
    "nameserver": [
      "100.100.100.100"
    ]
  },
  "directDnsDomains": [
    "+.tailscale.com",
    "+.tailscale.io"
  ],
  "directDoh": "https://dns.alidns.com/dns-query#DIRECT"
};

// --- [core/overlay.mjs] ---

function isPlainObject(value) {
  if (value === null || typeof value !== "object") return false;
  const proto = Object.getPrototypeOf(value);
  return proto === null || Object.getPrototypeOf(proto) === null;
}

function stringEntries(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((entry) => typeof entry === "string")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function clonePlainValue(value) {
  if (Array.isArray(value)) {
    return value.map((item) => clonePlainValue(item));
  }
  if (isPlainObject(value)) {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = clonePlainValue(v);
    }
    return out;
  }
  return value;
}

function deepMerge(target, patch) {
  if (!isPlainObject(patch)) {
    return patch === undefined ? clonePlainValue(target) : clonePlainValue(patch);
  }
  const result = isPlainObject(target) ? clonePlainValue(target) : {};
  for (const [rawKey, rawValue] of Object.entries(patch)) {
    if (rawValue === undefined) continue;

    if (rawKey.endsWith("!") && rawKey.length > 1) {
      const key = rawKey.slice(0, -1);
      result[key] = clonePlainValue(rawValue);
      continue;
    }

    if (rawKey.startsWith("+") && rawKey.length > 1) {
      const key = rawKey.slice(1);
      const base = Array.isArray(result[key]) ? result[key] : [];
      const items = Array.isArray(rawValue)
        ? clonePlainValue(rawValue)
        : [clonePlainValue(rawValue)];
      result[key] = [...items, ...base];
      continue;
    }

    if (rawKey.endsWith("+") && rawKey.length > 1) {
      const key = rawKey.slice(0, -1);
      const base = Array.isArray(result[key]) ? result[key] : [];
      const items = Array.isArray(rawValue)
        ? clonePlainValue(rawValue)
        : [clonePlainValue(rawValue)];
      result[key] = [...base, ...items];
      continue;
    }

    if (isPlainObject(rawValue) && isPlainObject(result[rawKey])) {
      result[rawKey] = deepMerge(result[rawKey], rawValue);
    } else {
      result[rawKey] = clonePlainValue(rawValue);
    }
  }
  return result;
}

function normalizeCustomConfig(rawConfig, options) {
  const custom = isPlainObject(rawConfig) ? rawConfig : {};
  const ts = isPlainObject(custom.tailscale) ? custom.tailscale : {};

  const effectiveTailscaleEnable =
    typeof ts.enable === "boolean" ? ts.enable : options.tailscaleEnable;

  const effectiveTailscaleProxyControl =
    typeof ts.proxyControl === "boolean"
      ? ts.proxyControl
      : options.tailscaleProxyControl;

  const customTailscaleDerpDomains = [
    ...new Set(
      (Array.isArray(ts.customDerpDomains) ? ts.customDerpDomains : [])
        .map((domain) =>
          String(domain).trim().toLowerCase().replace(/^\.+|\.+$/g, ""),
        )
        .filter(Boolean),
    ),
  ];

  const customTailscaleUdpPorts = [
    ...new Set(
      (Array.isArray(ts.customUdpPorts) ? ts.customUdpPorts : [])
        .map((port) => Number(port))
        .filter((port) => Number.isInteger(port) && port >= 1 && port <= 65535),
    ),
  ];

  const allDirectDomains = [
    ...new Set([
      ...(Array.isArray(options.extraDirectDomains)
        ? options.extraDirectDomains
        : []),
      ...(Array.isArray(custom.directDomains) ? custom.directDomains : [])
        .map((domain) =>
          String(domain)
            .trim()
            .toLowerCase()
            .replace(/^\+\.|^\.+|\.+$/g, ""),
        )
        .filter(Boolean),
    ]),
  ];

  const effectiveRegionEnable = { ...options.regionDefinitionsEnable };
  if (isPlainObject(custom.regionDefinitionsEnable)) {
    for (const [key, value] of Object.entries(custom.regionDefinitionsEnable)) {
      if (
        Object.prototype.hasOwnProperty.call(effectiveRegionEnable, key) &&
        typeof value === "boolean"
      ) {
        effectiveRegionEnable[key] = value;
      }
    }
  }

  const effectiveRuleEnable = { ...options.ruleOptionsEnable };
  if (isPlainObject(custom.ruleOptionsEnable)) {
    for (const [key, value] of Object.entries(custom.ruleOptionsEnable)) {
      if (
        Object.prototype.hasOwnProperty.call(effectiveRuleEnable, key) &&
        typeof value === "boolean"
      ) {
        effectiveRuleEnable[key] = value;
      }
    }
  }

  return {
    effectiveTailscaleEnable,
    effectiveTailscaleProxyControl,
    customTailscaleDerpDomains,
    customTailscaleUdpPorts,
    allDirectDomains,
    effectiveRegionEnable,
    effectiveRuleEnable,
    aiAllowedRegions: Array.isArray(custom.aiAllowedRegions)
      ? stringEntries(custom.aiAllowedRegions)
      : null,
    prependRules: stringEntries(custom.prependRules),
    hosts: isPlainObject(custom.hosts) ? custom.hosts : {},
    fakeIpFilter: stringEntries(custom.fakeIpFilter),
    nameserverPolicy: isPlainObject(custom.nameserverPolicy)
      ? custom.nameserverPolicy
      : {},
    tunRouteExcludeAddress: stringEntries(custom.tunRouteExcludeAddress),
    ipv6: typeof custom.ipv6 === "boolean" ? custom.ipv6 : null,
    blockPrivateRelay: custom.blockPrivateRelay === true,
  };
}

function mergeHosts(hosts, builtins) {
  if (!isPlainObject(hosts)) return builtins;
  const normalize = (name) => name.trim().toLowerCase().replace(/\.$/, "");
  const suffixes = Object.keys(builtins)
    .filter((key) => key.startsWith("+."))
    .map((key) => key.slice(2));
  const entries = Object.entries(hosts).filter(([key, value]) => {
    const name = normalize(key);
    if (Object.prototype.hasOwnProperty.call(builtins, name)) return false;
    if (suffixes.some((s) => name === s || name.endsWith(`.${s}`))) {
      return false;
    }

    // 避免与内置 Google Play 别名互指
    if (
      name !== "services.googleapis.com" &&
      name !== "+.services.googleapis.com"
    ) {
      return true;
    }
    const targets = Array.isArray(value) ? value : [value];
    return !targets.some(
      (target) =>
        typeof target === "string" &&
        normalize(target) === "services.googleapis.cn",
    );
  });
  return { ...Object.fromEntries(entries), ...builtins };
}

function normalizeDnsRuleSetKey(entry, providers) {
  if (!/^rule-set:/i.test(entry)) return entry;
  const names = entry
    .slice("rule-set:".length)
    .split(",")
    .map((name) => name.trim())
    .filter(
      (name) =>
        Object.prototype.hasOwnProperty.call(providers, name) &&
        providers[name].behavior !== "ipcidr",
    );
  return names.length ? `rule-set:${[...new Set(names)].join(",")}` : "";
}

function mergeFakeIpFilter(dns, providers) {
  const mode = dns?.["fake-ip-filter-mode"];
  if (mode !== undefined) {
    if (typeof mode !== "string") return [];
    const normalized = mode.trim().toLowerCase();
    if (normalized && normalized !== "blacklist") return [];
  }

  const filter = [];
  for (const entry of stringEntries(dns?.["fake-ip-filter"])) {
    const normalized = normalizeDnsRuleSetKey(entry, providers);
    if (normalized) filter.push(normalized);
  }
  return filter;
}

function mergeProxyServerNameserver(dns, commonPublicDnsRegex) {
  return stringEntries(dns?.["proxy-server-nameserver"]).filter(
    (entry) => !commonPublicDnsRegex.test(entry),
  );
}

function mergeProxyServerNameserverPolicy(dns, providers, builtInHosts) {
  const raw = dns?.["proxy-server-nameserver-policy"];
  if (!isPlainObject(raw)) return {};
  const normalizeHost = (host) =>
    host
      .trim()
      .toLowerCase()
      .replace(/^(?:\+\.|\*\.|\.)/, "")
      .replace(/\.$/, "");
  const blocked = new Set(Object.keys(builtInHosts).map(normalizeHost));
  const seenKeys = new Set();
  const policy = {};
  for (const [rawKey, rawValue] of Object.entries(raw)) {
    const trimmedKey = rawKey.trim();
    if (!trimmedKey) continue;
    const key = normalizeDnsRuleSetKey(trimmedKey, providers);
    if (!key) continue;
    const lowerKey = key.toLowerCase();
    if (blocked.has(normalizeHost(lowerKey)) || seenKeys.has(lowerKey)) continue;
    const values = Array.isArray(rawValue)
      ? stringEntries(rawValue)
      : typeof rawValue === "string" && rawValue.trim()
        ? [rawValue.trim()]
        : [];
    if (!values.length) continue;
    seenKeys.add(lowerKey);
    policy[key] = values;
  }
  return policy;
}

function mergeRouteExcludeAddress(
  existing,
  tailscaleEnable,
  tailscaleCidrs,
  customCidrs,
) {
  const routeExclusions = new Set(stringEntries(existing));
  if (tailscaleEnable) {
    for (const cidr of tailscaleCidrs) {
      routeExclusions.add(cidr);
    }
  }
  for (const cidr of stringEntries(customCidrs)) {
    routeExclusions.add(cidr);
  }
  return [...routeExclusions];
}

// --- [core/proxies.mjs] ---

function createAutoGroups(
  proxies,
  urlTestBaseOption,
  loadBalanceBaseOption,
  prefix = "",
) {
  if (!proxies.length) return [];
  return [
    { ...urlTestBaseOption, name: `${prefix}自动选择`, proxies },
    { ...loadBalanceBaseOption, name: `${prefix}负载均衡`, proxies },
  ];
}

function createRegionGroup(
  { name, icon, proxies, highRateProxies },
  selectBaseOption,
  urlTestBaseOption,
  loadBalanceBaseOption,
) {
  if (!proxies.length && !highRateProxies.length) return [];
  const autoGroups = createAutoGroups(
    proxies,
    urlTestBaseOption,
    loadBalanceBaseOption,
    `${name}-`,
  );
  const autoName = autoGroups[0] ? [autoGroups[0].name] : [];
  const lbName = autoGroups[1] ? [autoGroups[1].name] : [];
  return [
    ...autoGroups,
    {
      ...selectBaseOption,
      name,
      icon,
      proxies: [...autoName, ...proxies, ...highRateProxies, ...lbName],
    },
  ];
}

function processSubscriptionProxies(
  rawProxies,
  { builtInDirectProxies, excludeFilterEnable, excludeFilter },
) {
  // 具名直连仅保留为 dialer-proxy 出站，复用配置一致的同名内置直连
  const outbounds = [];
  const proxies = [];
  const reusedDirect = new Set();
  const namedDirectNames = new Set();
  const seenProxyNames = new Set();

  for (const proxy of Array.isArray(rawProxies) ? rawProxies : []) {
    if (!proxy || typeof proxy !== "object") continue;
    const type =
      typeof proxy.type === "string" ? proxy.type.toLowerCase() : undefined;
    if (type === "reject") continue;
    const direct = builtInDirectProxies.find((p) => p.name === proxy.name);
    if (direct) {
      if (type !== direct.type || proxy["ip-version"] !== direct["ip-version"]) {
        throw new Error(
          `直连节点「${proxy.name}」的类型或 ip-version 与内置配置不一致`,
        );
      }
      if (reusedDirect.has(proxy.name)) continue;
      reusedDirect.add(proxy.name);
      outbounds.push(proxy);
      continue;
    }
    if (type === "direct") {
      if (!proxy.name) continue;
      if (namedDirectNames.has(proxy.name)) {
        throw new Error(`直连节点「${proxy.name}」重复定义`);
      }
      namedDirectNames.add(proxy.name);
      outbounds.push(proxy);
      continue;
    }
    if (excludeFilterEnable && excludeFilter.test(proxy.name)) continue;
    if (seenProxyNames.has(proxy.name)) {
      throw new Error(`代理节点「${proxy.name}」重复定义`);
    }
    seenProxyNames.add(proxy.name);
    proxies.push(proxy);
    outbounds.push(proxy);
  }

  for (const name of seenProxyNames) {
    if (namedDirectNames.has(name)) {
      throw new Error(`代理节点「${name}」重复定义`);
    }
  }

  if (!proxies.length) {
    throw new Error(
      "配置文件中未找到任何代理节点，请使用机场提供的配置文件进行覆写",
    );
  }

  return { outbounds, proxies, reusedDirect };
}

function buildRegionGroups(
  proxies,
  {
    regionDefinitions,
    effectiveRegionEnable,
    highRateRegex,
    otherRegionMeta,
    selectBaseOption,
    urlTestBaseOption,
    loadBalanceBaseOption,
  },
) {
  const regionGroups = regionDefinitions
    .filter((r) => effectiveRegionEnable[r.name] === true)
    .map((r) => ({ ...r, proxies: [], highRateProxies: [] }));
  const otherGroup = {
    name: otherRegionMeta?.name || "其他节点",
    icon:
      otherRegionMeta?.icon ||
      "https://fastly.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/World_Map.png",
    proxies: [],
    highRateProxies: [],
  };

  for (const { name } of proxies) {
    const highRate = highRateRegex.test(name);
    const bucket = highRate ? "highRateProxies" : "proxies";

    let matched = false;
    for (const region of regionGroups) {
      if (highRate && region.name === "低倍率节点") continue;
      const matches =
        region.name === "高倍率节点" || region.regex === highRateRegex
          ? highRate
          : region.regex.test(name);
      if (!matches) continue;
      region[bucket].push(name);
      if (region.name !== "低倍率节点" && region.name !== "高倍率节点") {
        matched = true;
      }
    }

    // 倍率分组不影响地区归属
    if (!matched) otherGroup[bucket].push(name);
  }

  const generatedRegionGroups = [...regionGroups, otherGroup].flatMap((group) =>
    createRegionGroup(
      group,
      selectBaseOption,
      urlTestBaseOption,
      loadBalanceBaseOption,
    ),
  );

  return { generatedRegionGroups };
}

function collectDialerGroups(groups, proxies, generatedNames) {
  const dialers = proxies.filter((proxy) => proxy["dialer-proxy"]);
  if (!dialers.length) return [];

  const byName = new Map();
  const duplicates = new Set();
  for (const group of Array.isArray(groups) ? groups : []) {
    if (!group?.name) continue;
    if (byName.has(group.name)) duplicates.add(group.name);
    else byName.set(group.name, group);
  }

  const proxyNames = new Set(proxies.map((proxy) => proxy.name));
  const stack = dialers
    .map((proxy) => proxy["dialer-proxy"])
    .filter((name) => byName.has(name));
  const required = new Set();
  const active = new Set();

  // 深度优先遍历，区分共享依赖和当前路径上的循环引用
  while (stack.length) {
    const name = stack[stack.length - 1];
    if (required.has(name)) {
      active.delete(name);
      stack.pop();
      continue;
    }
    if (duplicates.has(name)) {
      throw new Error(`订阅策略组「${name}」重复定义`);
    }
    if (proxyNames.has(name)) {
      throw new Error(`订阅策略组「${name}」与节点重名`);
    }
    if (generatedNames.has(name)) {
      throw new Error(`订阅策略组「${name}」与脚本生成的策略组重名`);
    }

    required.add(name);
    active.add(name);
    const group = byName.get(name);
    const members = Array.isArray(group.proxies) ? group.proxies : [];
    for (const target of [...members, group["empty-fallback"]]) {
      if (active.has(target)) {
        throw new Error(`订阅策略组「${name}」与「${target}」存在循环引用`);
      }
      if (byName.has(target) && !required.has(target)) stack.push(target);
    }
  }

  const validMembers = new Set([
    "DIRECT",
    "REJECT",
    "REJECT-DROP",
    "PASS",
    "COMPATIBLE",
    ...proxyNames,
    ...required,
  ]);
  for (const proxy of dialers) {
    const target = proxy["dialer-proxy"];
    if (!validMembers.has(target)) {
      throw new Error(
        `节点「${proxy.name}」的 dialer-proxy 目标「${target}」不存在`,
      );
    }
  }

  return [...byName.values()]
    .filter((group) => required.has(group.name))
    .map((group) => {
      const fallback = group["empty-fallback"];
      if (fallback && !validMembers.has(fallback)) {
        throw new Error(
          `订阅策略组「${group.name}」的 empty-fallback 目标「${fallback}」不存在`,
        );
      }
      const members = Array.isArray(group.proxies)
        ? group.proxies.filter((name) => validMembers.has(name))
        : [];
      if (
        !members.length &&
        group["include-all"] !== true &&
        group["include-all-proxies"] !== true &&
        group["include-all-providers"] !== true &&
        !stringEntries(group.use).length
      ) {
        throw new Error(`订阅策略组「${group.name}」无可用成员`);
      }
      return Array.isArray(group.proxies)
        ? { ...group, proxies: members }
        : group;
    });
}

// --- [core/rules.mjs] ---

function buildTailscaleRules({
  enable,
  proxyControl,
  customDerpDomains,
  customUdpPorts,
  ipv4Cidr,
  ipv6Cidr,
  magicDnsSuffix,
  wgSrcPort,
  controlCidr,
  controlDomainSuffix,
  processRegex,
  directGroupName,
  proxyGroupName,
}) {
  if (!enable) return [];
  return [
    // 尾网段
    `IP-CIDR,${ipv4Cidr},${directGroupName},no-resolve`,
    `IP-CIDR6,${ipv6Cidr},${directGroupName},no-resolve`,

    // tailnet 域名
    `DOMAIN-SUFFIX,${magicDnsSuffix},${directGroupName}`,

    // 自建 DERP 精确域名
    ...customDerpDomains.map(
      (domain) => `DOMAIN,${domain},${directGroupName}`,
    ),

    // 自定义中继目的 UDP 端口与 WireGuard 打洞兜底
    ...customUdpPorts.map(
      (port) => `AND,((NETWORK,UDP),(DST-PORT,${port})),${directGroupName}`,
    ),
    `AND,((NETWORK,UDP),(SRC-PORT,${wgSrcPort})),${directGroupName}`,

    // 控制面按需代理
    ...(proxyControl
      ? [
          `AND,((NETWORK,TCP),(IP-CIDR,${controlCidr},no-resolve)),${proxyGroupName}`,
          `AND,((NETWORK,TCP),(DOMAIN-SUFFIX,${controlDomainSuffix})),${proxyGroupName}`,
        ]
      : []),

    // Tailscale 进程直连（含 STUN）
    `PROCESS-NAME-REGEX,${processRegex},${directGroupName}`,
  ];
}

function applyMihomoOverride(config, runtimeSpec) {
  const {
    directGroupName,
    proxyGroupName,
    globalGroupName,
    directGroupTestUrl,
    defaultAiAllowedRegions,
    defaultNonHkRegions,
    groupIcons,
    baseCoreOptions,
    builtInDirectProxies,
    excludeFilterEnable,
    excludeFilter,
    highRateRegex,
    regionDefinitions,
    otherRegionMeta,
    regionDefinitionsEnable,
    ruleOptionsEnable,
    selectBaseOption,
    urlTestBaseOption,
    loadBalanceBaseOption,
    baseRuleProviders,
    baseRules,
    fallbackRules,
    serviceConfigs,
    extraDirectDomains,
    tailscaleEnable,
    tailscaleProxyControl,
    tailscaleIpv4Cidr,
    tailscaleIpv6Cidr,
    tailscaleControlCidr,
    tailscaleControlDomainSuffix,
    tailscaleWgSrcPort,
    tailscaleProcessRegex,
    tailscaleMagicDns,
    tailscaleDirectDnsDomains,
    tailscaleDirectDoh,
    disallowedSubscriptionKeys,
    commonPublicDnsRegex,
    chinaDNS,
    foreignDNS,
    builtInHosts,
    cnDirectDnsProviders,
    fakeIpFilterPrefix,
    fakeIpFilterStatic,
    baseDnsConfig,
    ntpConfig,
    snifferConfig,
    tunBaseConfig,
    customConfig,
  } = runtimeSpec;

  const resolved = normalizeCustomConfig(customConfig, {
    tailscaleEnable,
    tailscaleProxyControl,
    extraDirectDomains,
    regionDefinitionsEnable,
    ruleOptionsEnable,
  });

  const directNames = builtInDirectProxies.map((p) => p.name);
  const { outbounds, proxies, reusedDirect } = processSubscriptionProxies(
    config.proxies,
    { builtInDirectProxies, excludeFilterEnable, excludeFilter },
  );

  // --- 构建地区组和倍率组 ---
  const { generatedRegionGroups } = buildRegionGroups(proxies, {
    regionDefinitions,
    effectiveRegionEnable: resolved.effectiveRegionEnable,
    highRateRegex,
    otherRegionMeta,
    selectBaseOption,
    urlTestBaseOption,
    loadBalanceBaseOption,
  });

  // --- 构建分流策略组与规则 ---
  const functionalGroups = [];
  const adblockRules = [];
  const serviceDomainRules = [];
  const serviceIpRules = [];
  const finalRuleProviders = {
    ...baseRuleProviders,
    extra_cn: {
      type: "inline",
      behavior: "domain",
      payload: resolved.allDirectDomains.map((domain) => `+.${domain}`),
    },
  };

  const groupNamesOfSelect = generatedRegionGroups
    .filter((g) => g.type === "select")
    .map((g) => g.name);

  // AI / 非港服务默认仅保留常见非港地区
  const aiRegionCandidates =
    resolved.aiAllowedRegions !== null
      ? resolved.aiAllowedRegions
      : defaultAiAllowedRegions;
  const aiAllowedRegions = aiRegionCandidates.filter((name) =>
    groupNamesOfSelect.includes(name),
  );
  const nonHkRegionCandidates = Array.isArray(defaultNonHkRegions)
    ? defaultNonHkRegions
    : defaultAiAllowedRegions;
  const nonHkRegions = nonHkRegionCandidates.filter((name) =>
    groupNamesOfSelect.includes(name),
  );

  const proxyModes = {
    default: [proxyGroupName, ...groupNamesOfSelect],
    ai: aiAllowedRegions.length > 0 ? aiAllowedRegions : [proxyGroupName],
    non_hk: nonHkRegions.length > 0 ? nonHkRegions : [proxyGroupName],
    direct: [proxyGroupName, directGroupName, ...groupNamesOfSelect],
    directfirst: [directGroupName, proxyGroupName, ...groupNamesOfSelect],
    reject: ["REJECT", "REJECT-DROP", "PASS"],
  };

  functionalGroups.push({
    ...selectBaseOption,
    name: proxyGroupName,
    proxies: [...groupNamesOfSelect],
    icon: groupIcons.proxy,
  });

  for (const svc of serviceConfigs) {
    if (!resolved.effectiveRuleEnable[svc.key]) continue;

    if (svc.key === "adblock") {
      adblockRules.push(...svc.rules);
    } else {
      serviceDomainRules.push(...svc.rules);
    }
    if (Array.isArray(svc.ipRules)) {
      serviceIpRules.push(...svc.ipRules);
    }

    const providers = svc.providers || {};
    for (const [providerName, providerConfig] of Object.entries(providers)) {
      finalRuleProviders[providerName] = providerConfig;
    }

    functionalGroups.push({
      ...selectBaseOption,
      name: svc.name,
      icon: svc.icon,
      proxies: [...proxyModes[svc.proxyMode || "default"]],
    });
  }

  const tailscaleRules = buildTailscaleRules({
    enable: resolved.effectiveTailscaleEnable,
    proxyControl: resolved.effectiveTailscaleProxyControl,
    customDerpDomains: resolved.customTailscaleDerpDomains,
    customUdpPorts: resolved.customTailscaleUdpPorts,
    ipv4Cidr: tailscaleIpv4Cidr,
    ipv6Cidr: tailscaleIpv6Cidr,
    magicDnsSuffix: tailscaleMagicDns.suffix,
    wgSrcPort: tailscaleWgSrcPort,
    controlCidr: tailscaleControlCidr,
    controlDomainSuffix: tailscaleControlDomainSuffix,
    processRegex: tailscaleProcessRegex,
    directGroupName,
    proxyGroupName,
  });

  const privateRelayRules = resolved.blockPrivateRelay
    ? [
        "DOMAIN,use-application-dns.net,REJECT",
        "DOMAIN,mask.icloud.com,REJECT",
        "DOMAIN,mask-h2.icloud.com,REJECT",
      ]
    : [];

  const finalRules = [
    ...resolved.prependRules,
    ...privateRelayRules,
    ...baseRules,
    ...tailscaleRules,
    ...adblockRules,
    ...serviceDomainRules,
    ...serviceIpRules,
  ];

  functionalGroups.push({
    ...selectBaseOption,
    name: directGroupName,
    proxies: directNames,
    url: directGroupTestUrl,
    icon: groupIcons.direct,
  });

  const globalGroup = {
    ...selectBaseOption,
    name: globalGroupName,
    proxies: [
      ...functionalGroups.map((g) => g.name),
      ...generatedRegionGroups.map((g) => g.name),
    ],
    icon: groupIcons.global,
  };

  const generatedGroups = [
    globalGroup,
    ...functionalGroups,
    ...generatedRegionGroups,
  ];
  const generatedNames = new Set(generatedGroups.map((group) => group.name));
  const allOutbounds = [
    ...outbounds,
    ...builtInDirectProxies.filter((p) => !reusedDirect.has(p.name)),
  ];
  for (const { name } of allOutbounds) {
    if (generatedNames.has(name)) {
      throw new Error(`节点「${name}」与脚本生成的策略组重名`);
    }
  }
  const dialerGroups = collectDialerGroups(
    config["proxy-groups"],
    allOutbounds,
    generatedNames,
  );

  // --- 覆盖基础配置 ---

  for (const key of disallowedSubscriptionKeys) {
    delete config[key];
  }

  config.proxies = allOutbounds;
  config["proxy-groups"] = [...generatedGroups, ...dialerGroups];
  config["rule-providers"] = finalRuleProviders;

  for (const [key, value] of Object.entries(baseCoreOptions)) {
    config[key] = isPlainObject(value) ? { ...value } : value;
  }
  const effectiveIpv6 =
    resolved.ipv6 !== null ? resolved.ipv6 : baseCoreOptions.ipv6;
  config.ipv6 = effectiveIpv6;

  const originalDns = config.dns;
  const privateProxyServerNameserver = mergeProxyServerNameserver(
    originalDns,
    commonPublicDnsRegex,
  );
  const privateProxyServerNameserverPolicy = mergeProxyServerNameserverPolicy(
    originalDns,
    finalRuleProviders,
    builtInHosts,
  );
  const chinaDnsRuleSets = cnDirectDnsProviders.filter(
    (name) =>
      Object.prototype.hasOwnProperty.call(finalRuleProviders, name) &&
      finalRuleProviders[name].behavior !== "ipcidr",
  );

  config["dns"] = {
    enable: baseDnsConfig.enable,
    ipv6: resolved.ipv6 !== null ? resolved.ipv6 : baseDnsConfig.ipv6,
    listen: baseDnsConfig.listen,
    "cache-algorithm": baseDnsConfig["cache-algorithm"],
    "use-hosts": baseDnsConfig["use-hosts"],
    "use-system-hosts": baseDnsConfig["use-system-hosts"],
    "enhanced-mode": baseDnsConfig["enhanced-mode"],
    "fake-ip-range": baseDnsConfig["fake-ip-range"],
    "fake-ip-range6": baseDnsConfig["fake-ip-range6"],
    "fake-ip-filter": [
      ...new Set([
        ...fakeIpFilterPrefix,
        ...resolved.allDirectDomains.map((domain) => `+.${domain}`),
        ...(resolved.effectiveTailscaleEnable
          ? [
              tailscaleMagicDns.domain,
              ...tailscaleDirectDnsDomains,
              ...resolved.customTailscaleDerpDomains,
            ]
          : []),
        ...fakeIpFilterStatic,
        ...resolved.fakeIpFilter,
        ...mergeFakeIpFilter(originalDns, finalRuleProviders),
      ]),
    ],
    "proxy-server-nameserver": [
      ...new Set([...chinaDNS, ...privateProxyServerNameserver]),
    ],
    ...(Object.keys(privateProxyServerNameserverPolicy).length
      ? { "proxy-server-nameserver-policy": privateProxyServerNameserverPolicy }
      : {}),
    "default-nameserver": [...baseDnsConfig["default-nameserver"]],
    nameserver: [...foreignDNS],
    "nameserver-policy": {
      ...(chinaDnsRuleSets.length
        ? { [`rule-set:${chinaDnsRuleSets.join(",")}`]: [...chinaDNS] }
        : {}),
      "rule-set:private": ["system"],
      ...(resolved.effectiveTailscaleEnable
        ? {
            [tailscaleMagicDns.domain]: [...tailscaleMagicDns.nameserver],
            ...Object.fromEntries(
              tailscaleDirectDnsDomains.map((domain) => [
                domain,
                [tailscaleDirectDoh],
              ]),
            ),
            ...Object.fromEntries(
              resolved.customTailscaleDerpDomains.map((domain) => [
                domain,
                [tailscaleDirectDoh],
              ]),
            ),
          }
        : {}),
      ...Object.fromEntries(
        Object.entries(resolved.nameserverPolicy)
          .map(([key, value]) => [
            key.trim(),
            Array.isArray(value)
              ? stringEntries(value)
              : typeof value === "string" && value.trim()
                ? [value.trim()]
                : [],
          ])
          .filter(([key, value]) => key && value.length),
      ),
    },
    "direct-nameserver": [...baseDnsConfig["direct-nameserver"]],
    "direct-nameserver-follow-policy":
      baseDnsConfig["direct-nameserver-follow-policy"],
  };

  const mergedInputHosts = {
    ...(isPlainObject(config.hosts) ? config.hosts : {}),
    ...resolved.hosts,
  };
  config["hosts"] = mergeHosts(mergedInputHosts, builtInHosts);

  config["ntp"] = { ...ntpConfig };
  config["sniffer"] = {
    ...snifferConfig,
    sniff: {
      TLS: { ports: [...snifferConfig.sniff.TLS.ports] },
      HTTP: {
        ports: [...snifferConfig.sniff.HTTP.ports],
        "override-destination": snifferConfig.sniff.HTTP["override-destination"],
      },
      QUIC: { ports: [...snifferConfig.sniff.QUIC.ports] },
    },
    "force-domain": [...snifferConfig["force-domain"]],
    "skip-domain": [...snifferConfig["skip-domain"]],
  };

  const routeExclusions = mergeRouteExcludeAddress(
    config.tun?.["route-exclude-address"],
    resolved.effectiveTailscaleEnable,
    [tailscaleIpv4Cidr, tailscaleIpv6Cidr],
    resolved.tunRouteExcludeAddress,
  );

  config["tun"] = {
    ...tunBaseConfig,
    "dns-hijack": [...tunBaseConfig["dns-hijack"]],
  };
  if (routeExclusions.length) {
    config.tun["route-exclude-address"] = routeExclusions;
  }

  config["rules"] = [...finalRules, ...fallbackRules];

  return config;
}

function resolveRuntimeCustomConfig(baseCustom) {
  if (typeof $arguments !== "object" || $arguments === null) return baseCustom;
  const out = clonePlainValue(baseCustom);
  const parseBool = (val) =>
    typeof val === "boolean"
      ? val
      : val === "true" || val === "1"
        ? true
        : val === "false" || val === "0"
          ? false
          : null;
  const tsEnable = parseBool($arguments.tailscale);
  if (tsEnable !== null) out.tailscale.enable = tsEnable;
  const tsCtrl = parseBool($arguments.tailscaleProxyControl);
  if (tsCtrl !== null) out.tailscale.proxyControl = tsCtrl;
  const ipv6Flag = parseBool($arguments.ipv6);
  if (ipv6Flag !== null) out.ipv6 = ipv6Flag;
  const relayFlag = parseBool($arguments.blockPrivateRelay);
  if (relayFlag !== null) out.blockPrivateRelay = relayFlag;
  if (typeof $arguments.aiRegions === "string" && $arguments.aiRegions.trim()) {
    out.aiAllowedRegions = $arguments.aiRegions
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return out;
}

// --- 主入口 ---

function main(config) {
  return applyMihomoOverride(config, {
    directGroupName: "直连",
    proxyGroupName: "默认代理",
    globalGroupName: "GLOBAL",
    directGroupTestUrl: "http://connectivitycheck.platform.hicloud.com/generate_204",
    defaultAiAllowedRegions: ["新加坡","日本","台湾省","美国"],
    defaultNonHkRegions: ["新加坡","日本","台湾省","美国"],
    groupIcons,
    baseCoreOptions,
    builtInDirectProxies,
    excludeFilterEnable,
    excludeFilter,
    highRateRegex,
    regionDefinitions,
    otherRegionMeta,
    regionDefinitionsEnable,
    ruleOptionsEnable,
    selectBaseOption,
    urlTestBaseOption,
    loadBalanceBaseOption,
    baseRuleProviders,
    baseRules,
    fallbackRules,
    serviceConfigs,
    extraDirectDomains,
    tailscaleEnable,
    tailscaleProxyControl,
    tailscaleIpv4Cidr: tailscaleSpec.ipv4Cidr,
    tailscaleIpv6Cidr: tailscaleSpec.ipv6Cidr,
    tailscaleControlCidr: tailscaleSpec.controlCidr,
    tailscaleControlDomainSuffix: tailscaleSpec.controlDomainSuffix,
    tailscaleWgSrcPort: tailscaleSpec.wgSrcPort,
    tailscaleProcessRegex: tailscaleSpec.processRegex,
    tailscaleMagicDns: tailscaleSpec.magicDns,
    tailscaleDirectDnsDomains: tailscaleSpec.directDnsDomains,
    tailscaleDirectDoh: tailscaleSpec.directDoh,
    disallowedSubscriptionKeys,
    commonPublicDnsRegex,
    chinaDNS,
    foreignDNS,
    builtInHosts,
    cnDirectDnsProviders,
    fakeIpFilterPrefix,
    fakeIpFilterStatic,
    baseDnsConfig,
    ntpConfig,
    snifferConfig,
    tunBaseConfig,
    customConfig: resolveRuntimeCustomConfig(customConfig),
  });
}

// 2026-12-29
