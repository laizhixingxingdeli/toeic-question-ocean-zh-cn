(function(){
  const pronunciations=Object.fromEntries(`
accept|/əkˈsɛpt/
accident|/ˈæksədənt/
accustom|/əˈkəstəm/
achieve|/əˈtʃiv/
amount|/əˈmaʊnt/
appear|/əˈpɪr/
attack|/əˈtæk/
attention|/əˈtɛnʃən/
avoid|/əˈvɔɪd/
believe|/bɪˈliv/
beyond|/bɪˈjɑnd/
bough|/baʊ/
breeze|/briz/
bull|/bʊl/
business|/ˈbɪznɪs/
canal|/kəˈnæl/
cape|/keɪp/
certain|/ˈsɝtən/
chill|/tʃɪl/
chop|/tʃɑp/
clap|/klæp/
clasp|/klæsp/
cliff|/klɪf/
climate|/ˈklaɪmɪt/
collect|/kəˈlɛkt/
complete|/kəmˈplit/
concern|/kənˈsɝn/
condition|/kənˈdɪʃən/
continue|/kənˈtɪnju/
convince|/kənˈvɪns/
course|/kɔrs/
current|/ˈkɝənt/
daisy|/ˈdeɪzi/
deer|/dɪr/
den|/dɛn/
design|/dɪˈzaɪn/
destroy|/dɪˈstrɔɪ/
develop|/dɪˈvɛləp/
dine|/daɪn/
discover|/dɪˈskəvɚ/
disease|/dɪˈziz/
display|/dɪˈspleɪ/
distinguish|/dɪˈstɪŋgwɪʃ/
dove|/dʌv/
entertain|/ˌɛntɚˈteɪn/
example|/ɪgˈzæmpəl/
expect|/ɪkˈspɛkt/
extreme|/ɪkˈstrim/
flatter|/ˈflætɚ/
fowl|/faʊl/
freedom|/ˈfridəm/
general|/ˈdʒɛnərəl/
globe|/gloʊb/
govern|/ˈgʌvɚn/
hedge|/hɛdʒ/
hoof|/huf/
human|/ˈhjumən/
increase|/ɪnˈkris/
indicate|/ˈɪndəˌkeɪt/
inevitable|/ɪnˈɛvətəbəl/
instruct|/ɪnˈstrʌkt/
judge|/dʒʌdʒ/
kitten|/ˈkɪtən/
lightning|/ˈlaɪtnɪŋ/
mist|/mɪst/
modern|/ˈmɑdɚn/
moss|/mɔs/
multiply|/ˈmʌltəˌplaɪ/
oat|/oʊt/
olive|/ˈɑlɪv/
palm|/pɑm/
peach|/pitʃ/
perfect|/ˈpɝfɪkt/
perish|/ˈpɛrɪʃ/
plum|/plʌm/
pony|/ˈpoʊni/
prey|/preɪ/
produce|/prəˈdus/
proper|/ˈprɑpɚ/
provide|/prəˈvaɪd/
public|/ˈpʌblɪk/
quality|/ˈkwɑləti/
rage|/reɪdʒ/
receive|/rɪˈsiv/
recent|/ˈrisənt/
refuse|/rɪˈfjuz/
regard|/rɪˈgɑrd/
require|/rɪˈkwaɪɚ/
sense|/sɛns/
shrub|/ʃrʌb/
sign|/saɪn/
sparrow|/ˈspɛroʊ/
squirrel|/ˈskwɝəl/
stem|/stɛm/
stump|/stʌmp/
system|/ˈsɪstəm/
thorn|/θɔrn/
tobacco|/təˈbækoʊ/
total|/ˈtoʊtəl/
vapor|/ˈveɪpɚ/
poverty|/ˈpɑvɚti/
prejudice|/ˈprɛdʒədɪs/
priority|/praɪˈɔrəti/
revenue|/ˈrɛvənu/
token|/ˈtoʊkən/
tournament|/ˈtʊrnəmənt/
treaty|/ˈtriti/
tunnel|/ˈtʌnəl/
symptom|/ˈsɪmptəm/
aboard|/əˈbɔrd/
belongings|/bɪˈlɔŋɪŋz/
blizzard|/ˈblɪzɚd/
circular|/ˈsɝkjəlɚ/
continental|/ˌkɑntəˈnɛntəl/
criterion|/kraɪˈtɪriən/
diagram|/ˈdaɪəˌgræm/
diligent|/ˈdɪlədʒənt/
diploma|/dɪˈploʊmə/
dispatch|/dɪˈspætʃ/
enterprise|/ˈɛntɚˌpraɪz/
ethical|/ˈɛθɪkəl/
european|/ˌjʊrəˈpiən/
everlasting|/ˌɛvɚˈlæstɪŋ/
exaggerate|/ɪgˈzædʒəˌreɪt/
excel|/ɪkˈsɛl/
excerpt|/ˈɛksɝpt/
farewell|/ˌfɛrˈwɛl/
fertilize|/ˈfɝtəˌlaɪz/
fiscal|/ˈfɪskəl/
formerly|/ˈfɔrmɚli/
fraud|/frɔd/
frequent|/ˈfrikwənt/
fro|/froʊ/
gene|/dʒin/
glimpse|/glɪmps/
gracious|/ˈgreɪʃəs/
habitat|/ˈhæbəˌtæt/
half|/hæf/
hereafter|/hɪrˈæftɚ/
hospitable|/hɑˈspɪtəbəl/
icy|/ˈaɪsi/
illustrate|/ˈɪləˌstreɪt/
inner|/ˈɪnɚ/
inquiry|/ɪnˈkwaɪri/
intact|/ɪnˈtækt/
interaction|/ˌɪntɚˈækʃən/
inward|/ˈɪnwɚd/
laboratory|/ˈlæbrəˌtɔri/
likewise|/ˈlaɪkˌwaɪz/
lunar|/ˈlunɚ/
magnetic|/mægˈnɛtɪk/
meantime|/ˈminˌtaɪm/
microscope|/ˈmaɪkrəˌskoʊp/
needy|/ˈnidi/
nevertheless|/ˌnɛvɚðəˈlɛs/
noticeable|/ˈnoʊtəsəbəl/
occupation|/ˌɑkjəˈpeɪʃən/
overhead|/ˈoʊvɚˌhɛd/
oversleep|/ˌoʊvɚˈslip/
paradox|/ˈpɛrəˌdɑks/
permanent|/ˈpɝmənənt/
perspective|/pɚˈspɛktɪv/
pitcher|/ˈpɪtʃɚ/
pork|/pɔrk/
postpone|/poʊstˈpoʊn/
previously|/ˈpriviəsli/
prominent|/ˈprɑmənənt/
radical|/ˈrædɪkəl/
readily|/ˈrɛdəli/
refresh|/rɪˈfrɛʃ/
`.trim().split("\n").map(line=>line.split("|")));

  const rows=[
    ["accept","v.","接受；同意","The supplier accepted the revised delivery date.","toeic-core","davinci-1","1"],
    ["accident","n.","事故；意外","Staff must report every workplace accident immediately.","toeic-core","davinci-1","1"],
    ["accustom","v.","使习惯","New employees need time to accustom themselves to the system.","broad","davinci-1","1"],
    ["achieve","v.","达成；实现","The sales team achieved its quarterly target.","toeic-core","davinci-1","1"],
    ["amount","n./v.","数量；金额；总计","The total amount appears at the bottom of the invoice.","toeic-core","davinci-1","1"],
    ["appear","v.","出现；似乎","The confirmation number will appear on the screen.","toeic-extended","davinci-1","1"],
    ["attack","n./v.","攻击；抨击","The security course explains how to prevent a cyber attack.","toeic-extended","davinci-1","1"],
    ["attention","n.","注意；留意","Please bring the damaged package to the clerk's attention.","toeic-core","davinci-1","1"],
    ["avoid","v.","避免","Book early to avoid a higher ticket price.","toeic-core","davinci-1","1"],
    ["believe","v.","相信；认为","We believe the new layout will improve customer flow.","toeic-extended","davinci-1","1"],
    ["beyond","prep./adv.","超过；在更远处","Requests received beyond the deadline may be rejected.","toeic-extended","davinci-1","1"],
    ["bough","n.","大树枝","A heavy bough blocked the garden path.","broad","davinci-1","1"],
    ["breeze","n./v.","微风；轻松完成","A cool breeze entered through the open window.","broad","davinci-1","1"],
    ["bull","n.","公牛","The farm tour includes a separate area for the bull.","broad","davinci-1","1"],
    ["business","n./adj.","商业；业务；商务的","The business center is open until nine.","toeic-core","davinci-1","1"],
    ["canal","n.","运河；水道","The sightseeing boat travels along the historic canal.","toeic-extended","davinci-1","1"],
    ["cape","n.","岬；斗篷","The lighthouse stands on the northern cape.","broad","davinci-1","1"],
    ["certain","adj.","确定的；某些","Certain documents must be submitted in person.","toeic-extended","davinci-1","1"],
    ["chill","n./v.","寒意；使冷却","Chill the samples before transporting them to the laboratory.","broad","davinci-1","1"],
    ["chop","v./n.","切碎；劈砍","The chef will chop the vegetables before the workshop.","broad","davinci-1","1"],
    ["clap","v./n.","拍手；掌声","The audience began to clap after the presentation.","broad","davinci-1","1"],
    ["clasp","v./n.","紧握；扣环","Clasp the safety strap before moving the equipment.","broad","davinci-1","1"],
    ["cliff","n.","悬崖；峭壁","The trail near the cliff is closed during heavy rain.","broad","davinci-1","1"],
    ["climate","n.","气候；风气","The report examines how climate affects regional tourism.","toeic-extended","davinci-1","1"],
    ["collect","v.","收集；领取","Visitors can collect their badges at the front desk.","toeic-core","davinci-1","1"],
    ["complete","v./adj.","完成；完整的","Please complete the expense form by Friday.","toeic-core","davinci-1","1"],
    ["concern","n./v.","关切；担忧；涉及","Please contact us if you have any concerns about the order.","toeic-core","davinci-1","1"],
    ["condition","n.","状况；条件","The equipment arrived in excellent condition.","toeic-core","davinci-1","1"],
    ["continue","v.","继续","The training program will continue through August.","toeic-core","davinci-1","1"],
    ["convince","v.","说服；使相信","The analyst convinced the board to review the proposal.","toeic-core","davinci-1","1"],
    ["course","n.","课程；路线；过程","Employees must complete the safety course online.","toeic-core","davinci-1","1"],
    ["current","adj./n.","目前的；水流","The current schedule is available on the website.","toeic-core","davinci-1","1"],
    ["daisy","n.","雏菊","White daisies were planted beside the entrance.","broad","davinci-1","1"],
    ["deer","n.","鹿","Drivers should watch for deer near the mountain road.","broad","davinci-1","1"],
    ["den","n.","兽穴；隐蔽小室","The documentary shows a bear returning to its den.","broad","davinci-1","1"],
    ["design","n./v.","设计；构思","The design team prepared three packaging options.","toeic-core","davinci-1","1"],
    ["destroy","v.","破坏；摧毁","Water can destroy documents stored on the basement floor.","toeic-extended","davinci-1","1"],
    ["develop","v.","发展；开发","The company plans to develop a new booking platform.","toeic-core","davinci-1","1"],
    ["dine","v.","用餐；宴请","Guests may dine on the rooftop terrace.","toeic-core","davinci-1","1"],
    ["discover","v.","发现","Technicians discovered a problem during the inspection.","toeic-extended","davinci-1","1"],
    ["disease","n.","疾病","The seminar focuses on the prevention of workplace disease.","toeic-extended","davinci-1","1"],
    ["display","n./v.","展示；陈列","The latest models are displayed near the main entrance.","toeic-core","davinci-1","1"],
    ["distinguish","v.","区分；辨别","Color labels help staff distinguish urgent orders from regular ones.","toeic-extended","davinci-1","1"],
    ["dove","n.","鸽子；和平象征","A dove landed on the station roof.","broad","davinci-1","2-3"],
    ["entertain","v.","招待；使娱乐","The restaurant often entertains corporate clients.","toeic-core","davinci-1","2-3"],
    ["example","n.","例子；范例","The guide provides an example of a completed claim form.","toeic-core","davinci-1","2-3"],
    ["expect","v.","预期；期待","We expect the replacement parts to arrive tomorrow.","toeic-core","davinci-1","2-3"],
    ["extreme","adj./n.","极端的；极端状况","Outdoor work may be canceled in extreme weather.","toeic-extended","davinci-1","2-3"],
    ["flatter","v.","奉承；使显得更好看","This lighting flatters the products in the window display.","broad","davinci-1","2-3"],
    ["fowl","n.","家禽；禽鸟","The market sells locally raised fowl.","broad","davinci-1","2-3"],
    ["freedom","n.","自由；自主权","The flexible schedule gives employees more freedom.","toeic-extended","davinci-1","2-3"],
    ["general","adj./n.","一般的；总体的；主管","The general instructions are printed on the first page.","toeic-extended","davinci-1","2-3"],
    ["globe","n.","地球；球体","The company ships its products across the globe.","toeic-extended","davinci-1","2-3"],
    ["govern","v.","管理；支配","Local regulations govern the use of outdoor signs.","toeic-extended","davinci-1","2-3"],
    ["hedge","n./v.","树篱；降低风险","A hedge separates the parking lot from the garden.","broad","davinci-1","2-3"],
    ["hoof","n.","蹄","The guide checked the horse's hoof before the tour.","broad","davinci-1","2-3"],
    ["human","adj./n.","人类的；人","Human error caused the duplicate reservation.","toeic-extended","davinci-1","2-3"],
    ["increase","n./v.","增加；提高","The store reported an increase in online orders.","toeic-core","davinci-1","2-3"],
    ["indicate","v.","指出；显示","A red light indicates that the machine needs attention.","toeic-core","davinci-1","2-3"],
    ["inevitable","adj.","不可避免的","Some delays are inevitable during the renovation.","toeic-extended","davinci-1","2-3"],
    ["instruct","v.","指示；教导","The supervisor instructed staff to use the rear entrance.","toeic-core","davinci-1","2-3"],
    ["judge","n./v.","评审；判断","A panel will judge the product designs next week.","toeic-extended","davinci-1","2-3"],
    ["kitten","n.","小猫","A kitten was resting beside the bookstore window.","broad","davinci-1","2-3"],
    ["lightning","n.","闪电","The outdoor concert was delayed because of lightning.","toeic-extended","davinci-1","2-3"],
    ["mist","n./v.","薄雾；起雾","Morning mist reduced visibility at the airport.","toeic-extended","davinci-1","2-3"],
    ["modern","adj.","现代的；新式的","The renovated lobby has a modern design.","toeic-core","davinci-1","2-3"],
    ["moss","n.","苔藓","Moss covers the stones near the fountain.","broad","davinci-1","2-3"],
    ["multiply","v.","乘；大幅增加","Online complaints multiplied after the service interruption.","broad","davinci-1","2-3"],
    ["oat","n.","燕麦","The cafe offers oat milk at no extra charge.","broad","davinci-1","2-3"],
    ["olive","n./adj.","橄榄；橄榄色的","The chef added sliced olives to the salad.","broad","davinci-1","2-3"],
    ["palm","n.","手掌；棕榈树","Palm trees line the hotel entrance.","broad","davinci-1","2-3"],
    ["peach","n.","桃子；桃色","Fresh peaches are delivered to the restaurant every morning.","broad","davinci-1","2-3"],
    ["perfect","adj./v.","完美的；使完善","The smaller room is perfect for private meetings.","toeic-extended","davinci-1","2-3"],
    ["perish","v.","死亡；腐坏","Perishable food may perish if the refrigerator loses power.","broad","davinci-1","2-3"],
    ["plum","n.","李子；深紫色","The bakery uses fresh plums in its seasonal tart.","broad","davinci-1","2-3"],
    ["pony","n.","小马","Children may ride a pony during the farm festival.","broad","davinci-1","2-3"],
    ["prey","n./v.","猎物；捕食","The documentary follows a bird searching for prey.","broad","davinci-1","2-3"],
    ["produce","v./n.","生产；农产品","The factory can produce five hundred units a day.","toeic-core","davinci-1","2-3"],
    ["proper","adj.","适当的；正确的","Employees must wear proper safety equipment.","toeic-core","davinci-1","2-3"],
    ["provide","v.","提供","The hotel provides free transportation to the airport.","toeic-core","davinci-1","2-3"],
    ["public","adj./n.","公共的；大众","The gallery will open to the public on Saturday.","toeic-core","davinci-1","2-3"],
    ["quality","n./adj.","质量；优质的","The inspector checks the quality of every finished product.","toeic-core","davinci-1","2-3"],
    ["rage","n./v.","盛怒；肆虐","The storm continued to rage throughout the night.","broad","davinci-1","2-3"],
    ["receive","v.","收到；接待","You will receive a confirmation email within one hour.","toeic-core","davinci-1","2-3"],
    ["recent","adj.","最近的；近来的","Recent survey results show higher customer satisfaction.","toeic-core","davinci-1","2-3"],
    ["refuse","v.","拒绝","The carrier may refuse packages without proper labels.","toeic-core","davinci-1","2-3"],
    ["regard","n./v.","考虑；视为；关于","Please contact the manager regarding your refund request.","toeic-core","davinci-1","2-3"],
    ["require","v.","需要；规定","The position requires at least two years of experience.","toeic-core","davinci-1","2-3"],
    ["sense","n./v.","感觉；意识到；道理","The revised schedule makes sense for both departments.","toeic-extended","davinci-1","2-3"],
    ["shrub","n.","灌木","Several shrubs were planted around the patio.","broad","davinci-1","2-3"],
    ["sign","n./v.","标志；签署","Please sign the form before returning it.","toeic-core","davinci-1","2-3"],
    ["sparrow","n.","麻雀","A sparrow flew into the station waiting area.","broad","davinci-1","2-3"],
    ["squirrel","n.","松鼠","A squirrel was crossing the park path.","broad","davinci-1","2-3"],
    ["stem","n./v.","茎；源自；阻止","The delay stemmed from a shortage of materials.","toeic-extended","davinci-1","2-3"],
    ["stump","n./v.","树桩；难倒","Workers removed an old stump near the loading area.","broad","davinci-1","2-3"],
    ["system","n.","系统；体制","The reservation system will be offline tonight.","toeic-core","davinci-1","2-3"],
    ["thorn","n.","刺；棘刺","Wear gloves when trimming branches with thorns.","broad","davinci-1","2-3"],
    ["tobacco","n.","烟草；烟叶","The property has a strict policy against tobacco use indoors.","broad","davinci-1","2-3"],
    ["total","n./adj./v.","总数；总计的；合计","The total cost includes delivery and installation.","toeic-core","davinci-1","2-3"],
    ["vapor","n.","蒸气；水气","Water vapor formed on the cold display case.","toeic-extended","davinci-1","2-3"],
    ["poverty","n.","贫穷","The charity supports programs that reduce urban poverty.","toeic-extended","davinci-2","48"],
    ["prejudice","n./v.","偏见；使抱偏见","The workshop addresses prejudice in hiring decisions.","toeic-extended","davinci-2","48"],
    ["priority","n.","优先事项；优先权","Customer safety remains our highest priority.","toeic-core","davinci-2","48"],
    ["revenue","n.","营收；收入","Online subscriptions generated additional revenue.","toeic-core","davinci-2","48"],
    ["token","n./adj.","代币；象征；象征性的","Use the digital token to enter the secure area.","toeic-extended","davinci-2","48"],
    ["tournament","n.","锦标赛；竞赛","The hotel will host a regional golf tournament.","toeic-extended","davinci-2","48"],
    ["treaty","n.","条约；协定","The article examines how the trade treaty affects exporters.","toeic-extended","davinci-2","48"],
    ["tunnel","n./v.","隧道；挖掘隧道","The train will pass through a tunnel before reaching the airport.","toeic-extended","davinci-2","48"],
    ["symptom","n.","症状；征兆","Employees with flu symptoms should stay home.","toeic-extended","davinci-2","48"],
    ["aboard","adv./prep.","在交通工具上；上车船","All passengers are now aboard the train.","toeic-core","davinci-2","49"],
    ["belongings","n.","随身物品；财物","Please keep your belongings with you at all times.","toeic-core","davinci-2","49"],
    ["blizzard","n.","暴风雪","Several flights were canceled because of the blizzard.","toeic-extended","davinci-2","49"],
    ["circular","adj./n.","圆形的；公告传单","The company issued a circular about the new parking rules.","toeic-extended","davinci-2","49"],
    ["continental","adj.","大陆的；欧陆式的","A continental breakfast is included in the room rate.","toeic-extended","davinci-2","49"],
    ["criterion","n.","标准；准则","Cost is only one criterion used to select a supplier.","toeic-core","davinci-2","49"],
    ["diagram","n./v.","图解；示意图","The manual includes a diagram of the ventilation system.","toeic-core","davinci-2","49"],
    ["diligent","adj.","勤勉的；细心的","The diligent assistant checked every entry twice.","toeic-core","davinci-2","49"],
    ["diploma","n.","毕业证书；文凭","Applicants must submit a copy of their diploma.","toeic-core","davinci-2","49"],
    ["dispatch","n./v.","派遣；发送；迅速处理","The warehouse will dispatch the order this afternoon.","toeic-core","davinci-2","49"],
    ["enterprise","n.","企业；事业","The program provides grants to small enterprises.","toeic-core","davinci-2","49"],
    ["ethical","adj.","合乎伦理的；道德的","The company adopted stricter ethical sourcing standards.","toeic-core","davinci-2","50"],
    ["european","adj./n.","欧洲的；欧洲人","The European branch will join the online conference.","toeic-extended","davinci-2","50"],
    ["everlasting","adj./n.","永久的；永恒","The material is durable, but it is not everlasting.","broad","davinci-2","50"],
    ["exaggerate","v.","夸大；言过其实","The advertisement should not exaggerate the product's benefits.","toeic-extended","davinci-2","50"],
    ["excel","v.","胜过；擅长","The candidate excels at resolving customer complaints.","toeic-core","davinci-2","50"],
    ["excerpt","n./v.","摘录；节录","An excerpt from the report appears in the newsletter.","toeic-core","davinci-2","50"],
    ["farewell","n./adj./int.","告别；送别的；再会","The department held a farewell lunch for its retiring manager.","toeic-core","davinci-2","50"],
    ["fertilize","v.","施肥；使受精","Gardeners fertilize the plants twice each year.","broad","davinci-2","50"],
    ["fiscal","adj.","财政的；会计年度的","The budget will be reviewed before the next fiscal year.","toeic-core","davinci-2","50"],
    ["formerly","adv.","以前；从前","The building was formerly used as a warehouse.","toeic-core","davinci-2","50"],
    ["fraud","n.","诈欺；诈骗","Customers should report suspected payment fraud immediately.","toeic-core","davinci-2","50"],
    ["frequent","adj./v.","频繁的；常到访","Frequent travelers can receive additional benefits.","toeic-core","davinci-2","50"],
    ["fro","adv.","向后；向那边","The cleaning machine moved to and fro across the floor.","broad","davinci-2","50"],
    ["gene","n.","基因","The laboratory studies a gene linked to the disease.","toeic-extended","davinci-2","50"],
    ["glimpse","n./v.","一瞥；短暂看见","Visitors can catch a glimpse of the production area.","toeic-extended","davinci-2","50"],
    ["gracious","adj.","亲切有礼的；宽厚的","The host was gracious to every conference guest.","toeic-core","davinci-2","50"],
    ["habitat","n.","栖息地；生长环境","The construction plan protects the birds' natural habitat.","toeic-extended","davinci-2","50"],
    ["half","n./adj./adv.","一半；半数的","Half of the meeting rooms have been renovated.","broad","davinci-2","50"],
    ["hereafter","adv./n.","此后；今后","The revised policy will hereafter apply to all branches.","toeic-extended","davinci-2","50"],
    ["hospitable","adj.","好客的；适宜的","The staff created a hospitable environment for overseas guests.","toeic-core","davinci-2","50"],
    ["icy","adj.","结冰的；冰冷的","Buses may be delayed because of icy road conditions.","toeic-extended","davinci-2","50"],
    ["illustrate","v.","说明；图解","The chart illustrates changes in monthly revenue.","toeic-core","davinci-2","50"],
    ["inner","adj./n.","内部的；里面","The inner door remains locked outside business hours.","toeic-extended","davinci-2","50"],
    ["inquiry","n.","询问；调查","The support team responded to the customer's inquiry.","toeic-core","davinci-2","50"],
    ["intact","adj.","完整无损的","The package arrived intact despite the long journey.","toeic-extended","davinci-2","50"],
    ["interaction","n.","互动；相互影响","The workshop encourages interaction among participants.","toeic-core","davinci-2","50"],
    ["inward","adj./adv.","内部的；向内","The doors open inward toward the lobby.","toeic-extended","davinci-2","50"],
    ["laboratory","n.","实验室","All laboratory visitors must wear protective glasses.","toeic-core","davinci-2","50"],
    ["likewise","adv.","同样地；也","The first proposal reduced costs, and the second did likewise.","toeic-extended","davinci-2","50"],
    ["lunar","adj.","月球的；阴历的","The museum opened an exhibition about lunar exploration.","broad","davinci-2","50"],
    ["magnetic","adj.","有磁性的；有吸引力的","A magnetic strip keeps the cabinet door closed.","toeic-extended","davinci-2","50"],
    ["meantime","n./adv.","其间；同时","The printer is being repaired; in the meantime, use the one upstairs.","toeic-core","davinci-2","50"],
    ["microscope","n.","显微镜","The technician placed the sample under a microscope.","toeic-extended","davinci-2","50"],
    ["needy","adj.","贫困的；需要照顾的","The charity provides meals to needy families.","broad","davinci-2","50"],
    ["nevertheless","adv.","尽管如此；然而","Demand declined; nevertheless, the company remained profitable.","toeic-extended","davinci-2","50"],
    ["noticeable","adj.","明显的；容易察觉的","There was a noticeable improvement in service speed.","toeic-core","davinci-2","50"],
    ["occupation","n.","职业；占用","Please state your occupation on the registration form.","toeic-core","davinci-2","50"],
    ["overhead","n./adj./adv.","营运间接费；头顶的","The company reduced overhead by sharing office space.","toeic-core","davinci-2","50"],
    ["oversleep","v.","睡过头","Call the supervisor if you oversleep and expect to be late.","broad","davinci-2","50"],
    ["paradox","n.","看似矛盾的情况","It is a paradox that higher demand produced lower profits.","toeic-extended","davinci-2","50"],
    ["permanent","adj.","永久的；固定的","The temporary desk will be replaced by a permanent counter.","toeic-core","davinci-2","51"],
    ["perspective","n.","观点；看法","The consultant offered a different perspective on the expansion.","toeic-core","davinci-2","51"],
    ["pitcher","n.","水壶；投手","A pitcher of water was placed on the conference table.","broad","davinci-2","51"],
    ["pork","n.","猪肉","The restaurant clearly labels dishes that contain pork.","broad","davinci-2","51"],
    ["postpone","v.","延期","The organizers postponed the event because of the storm.","toeic-core","davinci-2","51"],
    ["previously","adv.","先前；以前","The room was previously reserved by another department.","toeic-core","davinci-2","51"],
    ["prominent","adj.","重要的；显眼的","A prominent architect will lead the renovation project.","toeic-core","davinci-2","51"],
    ["radical","adj./n.","彻底的；激进的；根本","The proposal calls for a radical change in delivery operations.","toeic-extended","davinci-2","51"],
    ["readily","adv.","容易地；乐意地","Replacement parts are readily available from local suppliers.","toeic-core","davinci-2","51"],
    ["refresh","v.","使恢复精神；更新","Refresh the browser to view the updated schedule.","toeic-core","davinci-2","51"]
  ];

  const sourceTitles={
    "davinci-1":"达文西 1",
    "davinci-2":"达文西 2"
  };
  const fitLabels={
    "toeic-core":"托业核心",
    "toeic-extended":"托业延伸",
    broad:"雅思／托福广域"
  };
  const entries=rows.map(([word,pos,zh,example,fit,source,page])=>({
    word,
    pos,
    kk:pronunciations[word] || "",
    zh,
    example,
    fit,
    fitLabel:fitLabels[fit],
    source,
    sourceTitle:sourceTitles[source],
    sourcePage:page,
    sourceLabel:`${sourceTitles[source]} p.${page}`
  }));

  window.DAVINCI_VOCABULARY={
    version:"1.0.0",
    note:"词头取自用户提供的扫描教材；中文释义、音标、分类与例句由本专案重新整理。",
    fitLabels,
    entries
  };

  window.TOEIC_VOCAB_LEXICON=window.TOEIC_VOCAB_LEXICON || {};
  entries.forEach(entry=>{
    if(!window.TOEIC_VOCAB_LEXICON[entry.word]){
      window.TOEIC_VOCAB_LEXICON[entry.word]={
        pos:entry.pos,
        kk:entry.kk,
        zh:entry.zh,
        example:entry.example
      };
    }
  });
})();
