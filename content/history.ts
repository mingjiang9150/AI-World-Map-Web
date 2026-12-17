export const eras = [
  { start: 1956, title: "人工智能的起点", color: "#9a6325", intro: "一批研究者尝试把推理写成规则，另一批人让机器从例子中学习。两条路线很早就同时出现了。" },
  { start: 1980, title: "规则与学习", color: "#a55739", intro: "写下专家的经验可以解决具体问题。可当规则有几千条、年年都要改，能不能让机器自己找规律？" },
  { start: 1997, title: "搜索与数据", color: "#516e94", intro: "棋局可以向前推演，手写数字却很难靠穷举认出。面对不同任务，研究者找到了不同的办法。" },
  { start: 2012, title: "深度学习突破", color: "#585aa1", intro: "同样是神经网络，给它不同的练习方式，它能认出照片里的物体，也能画出从没见过的图像。" },
  { start: 2017, title: "大模型与生成", color: "#7653a3", intro: "先在海量文本上练习，再去做具体任务。沿着这条路线，同一个模型逐渐能应对越来越多的问题。" },
  { start: 2022, title: "对话与智能体", color: "#14756e", intro: "从回答一句话，到查资料、用工具、检查结果，衡量 AI 的标准也多了一项。它把事情办成了吗？" },
] as const;

export type Milestone = {
  id: string;
  year: number;
  name: string;
  question: string;
  story: string;
  impact: string;
  source: [label: string, url: string];
  related: string;
  aliases?: string;
};

// Dates refer to the specific paper, public demonstration or release described.
// The six sections are reading aids. Their research traditions overlap.
export const milestones: Milestone[] = [
  {
    id: "dartmouth", year: 1956, name: "达特茅斯会议",
    question: "为什么把 1956 年当作 AI 的起点？",
    story: "一台能下棋的电脑，和一台会翻译的电脑，有什么共同之处？1956 年夏天，麦卡锡等人在达特茅斯学院组织了一场研讨会。他们想知道，能否把学习、推理和使用语言的过程描述得足够精确，让机器也能照着做。",
    impact: "“人工智能”这个名字已写在 1955 年的研究提案里。次年的研讨会让分散的探索有了共同的研究方向。通常说的“AI 诞生”，指的是这门学科逐渐成形。",
    source: ["达特茅斯学院 · 会议与提案", "https://ai.dartmouth.edu/our-story"],
    related: "perceptron", aliases: "Dartmouth McCarthy 麦卡锡 AI 诞生",
  },
  {
    id: "perceptron", year: 1958, name: "感知机",
    question: "不写识别规则，机器怎么学会分类？",
    story: "假设要判断一张卡片上的方块偏左还是偏右。可以把判断方法写进程序，也可以给机器看一张张卡片，每次猜错就告诉它答案。罗森布拉特在这一年展示的感知机，走的是后一条路。",
    impact: "每个输入对判断都有不同的影响，出错后就调整这些权重。简单感知机能学到的分界线有限。后来研究者要解决的是，多加几层之后，怎样让里面每一层也跟着改？",
    source: ["康奈尔大学 · 感知机演示回顾", "https://news.cornell.edu/stories/2019/09/professors-perceptron-paved-way-ai-60-years-too-soon"],
    related: "backprop", aliases: "Perceptron Rosenblatt 神经网络 机器学习",
  },
  {
    id: "eliza", year: 1966, name: "ELIZA 对话程序",
    question: "一句反问，为什么让人觉得被理解了？",
    story: "你说“我总担心考试”，对方回“你为什么总担心考试？”这类对话用很少的规则就能实现。魏泽鲍姆发表的 ELIZA 程序会找关键词、拆分句子，再按脚本把部分原话拼进回答。",
    impact: "只要把“我”换成“你”，再把陈述改成问题，回应听起来就很贴切。判断对话系统的能力，还得看它能否处理改写、追问和前后矛盾的信息。",
    source: ["Weizenbaum · ELIZA 原论文", "https://web.stanford.edu/class/cs124/p36-weizenabaum.pdf"],
    related: "chatgpt", aliases: "符号主义 聊天机器人",
  },
  {
    id: "lighthill", year: 1973, name: "莱特希尔报告之争",
    question: "为什么演示很精彩，换个场景就失灵？",
    story: "假设每一步都有十种选择。往前试两步有一百种走法，试十步就有一百亿种。1973 年英国一场公开辩论围绕莱特希尔报告展开，争议之一就是这种“组合爆炸”有多难克服。",
    impact: "在简化环境里奏效的办法，到了真实世界可能算不完。这场争论也是理解早期 AI 寒冬的一个切口。后来下棋程序的一项关键本领，就是尽早放弃不值得继续推演的走法。",
    source: ["爱丁堡大学 · 辩论录像与报告", "https://www.aiai.ed.ac.uk/events/lighthill1973/"],
    related: "deep-blue", aliases: "Lighthill 人工智能寒冬 AI winter",
  },
  {
    id: "r1", year: 1980, name: "R1 专家系统",
    question: "一张电脑订单，怎么变成装机方案？",
    story: "客户订了主机和外设，工程师还得判断它们是否兼容、缺哪些部件、该怎么接线。DEC 使用的 R1 把这类经验写成一条条条件和动作。每补全一项配置，又可能触发下一条规则。",
    impact: "在边界清楚的业务里，专家经验可以被反复执行。随着产品更新，团队也遇到了另一道难题。改了一条规则，怎么知道它还会影响哪些订单？",
    source: ["McDermott · R1 系统论文", "https://cdn.aaai.org/AAAI/1980/AAAI80-076.pdf"],
    related: "xcon", aliases: "XCON 规则引擎 符号主义",
  },
  {
    id: "backprop", year: 1986, name: "反向传播",
    question: "模型认错了一个字，里面哪一层该改？",
    story: "假设神经网络把手写的 3 认成 8。我们知道最后的答案错了，却没有给中间每一层写标准答案。鲁梅尔哈特、辛顿和威廉斯的论文展示了怎样从输出端往回算，估计各处权重的微小变化会怎样影响误差。",
    impact: "这样一来，中间层也能根据同一个目标调整，逐渐学出有用的特征。这篇论文推动了反向传播在多层网络中的应用。训练更深的网络还要等数据和算力跟上。",
    source: ["Nature · 反向传播论文", "https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf"],
    related: "lenet", aliases: "Backpropagation Hinton 深度学习 神经网络",
  },
  {
    id: "xcon", year: 1987, name: "XCON 的维护难题",
    question: "有了 6,200 条规则，还能改得动吗？",
    story: "研究者回顾电脑配置系统 XCON 时发现，七年里它已经积累了 6,200 条规则，每年约有一半要变。系统仍能完成任务，可工程师越来越难判断一处修改会牵动哪些旧规则。",
    impact: "团队为此重新设计了组织规则的方式。这个案例把专家系统的成本说得很具体。除了看今天配对了多少订单，还要算明年更新产品时要改多少地方。",
    source: ["AAAI · XCON 可维护性研究", "https://cdn.aaai.org/AAAI/1987/AAAI87-148.pdf"],
    related: "r1", aliases: "R1 专家系统 知识工程",
  },
  {
    id: "svm", year: 1995, name: "支持向量机",
    question: "两条线都能分对，应该选哪条？",
    story: "把两类样本想成纸上的红点和蓝点。很多条直线都能把它们隔开。支持向量机的一条思路是，让分界线离两边最近的点尽量远，给没见过的样本多留一点余地。",
    impact: "科尔特斯和瓦普尼克的论文还处理了样本无法完全分开的情形。这个例子说明了机器学习的核心难题之一。训练时全答对，也未必能把新样本分好。",
    source: ["Cortes 与 Vapnik · 原论文", "https://link.springer.com/article/10.1007/BF00994018"],
    related: "perceptron", aliases: "SVM Support Vector Machine 统计学习 分类",
  },
  {
    id: "deep-blue", year: 1997, name: "深蓝击败卡斯帕罗夫",
    question: "赢下国际象棋，电脑算了多少步？",
    story: "IBM 的深蓝在六局对抗赛中战胜世界冠军卡斯帕罗夫。它借助专用硬件高速推演走法，再用评估函数给局面打分。明显不利的分支可以提前停下，有威胁的变化则值得再多算几步。",
    impact: "强大的搜索能力配合棋类知识，足以在一个规则严密的任务上战胜顶尖棋手。换到每步可选位置更多的围棋，怎样挑出值得搜索的方向就更关键了。",
    source: ["IBM · 深蓝项目档案", "https://www.ibm.com/history/deep-blue"],
    related: "alphago", aliases: "Deep Blue 搜索 棋类",
  },
  {
    id: "lstm", year: 1997, name: "长短期记忆网络 LSTM",
    question: "读到句尾，开头的线索还在吗？",
    story: "“我在法国住了十年，后来搬了很多次家，最熟悉的外语是……”要接出“法语”，前面那个地名很有用。早期循环神经网络逐步读入文字，隔得越远，训练时越难学会保留这类线索。",
    impact: "LSTM 设计了可以跨越多个时间步保存信息的单元，控制哪些内容写入、哪些读出。它缓解了长距离学习的困难，但阅读仍要一步一步进行。",
    source: ["Hochreiter 与 Schmidhuber · 原论文", "https://pubmed.ncbi.nlm.nih.gov/9377276/"],
    related: "attention", aliases: "RNN Long Short-Term Memory 序列模型",
  },
  {
    id: "lenet", year: 1998, name: "LeNet-5 识别手写数字",
    question: "同一个 7 写偏了，机器还认得吗？",
    story: "同一个人写两次数字，横线也很难落在完全相同的位置。卷积网络让同一组检测器在图片各处寻找局部形状，再把找到的线条和转角组合起来。LeCun 等人用 LeNet-5 演示了这种做法。",
    impact: "论文还介绍了银行支票识别系统。小小的手写数字让一个重要思路经受了实际检验。识别图像所需的特征，可以跟着识别任务一起学出来。",
    source: ["LeCun 等 · 文档识别论文", "https://leon.bottou.org/papers/lecun-98h"],
    related: "alexnet", aliases: "CNN 卷积神经网络 深度学习",
  },
  {
    id: "imagenet", year: 2009, name: "ImageNet 图像数据库",
    question: "怎么知道一个模型真的更会认图？",
    story: "两个团队各用自家的照片测试，一个拍正脸，一个拍远景，准确率就很难直接比。ImageNet 团队按概念层级组织大量带有类别标注的图片，把“狗”继续细分到不同犬种。",
    impact: "大规模标注既给模型提供了练习材料，也为后来的统一竞赛提供了基础。大家在相同规则下答同一套题，方法之间的差距就变得容易看见。",
    source: ["Deng 等 · ImageNet 论文", "https://www-cs.stanford.edu/groups/vision/pdf/ImageNet_CVPR2009.pdf"],
    related: "alexnet", aliases: "李飞飞 数据集 训练数据 计算机视觉",
  },
  {
    id: "alexnet", year: 2012, name: "AlexNet 赢得图像识别赛",
    question: "神经网络早就有了，为什么是 2012 年？",
    story: "那年的 ImageNet 比赛中，模型给每张图片列出五个最可能的类别，正确答案不在其中就算错。按这个标准，AlexNet 团队的错误率是 15.3%，第二名是 26.2%。这道差距，让很多人重新衡量深度学习能做什么。",
    impact: "关键条件在这时凑到了一起。大量标注图片让网络有得练，GPU 让训练跑得动，多层卷积网络能从图片里逐层学出特征。三者放在同一场比赛里，效果有了清楚的参照。",
    source: ["NeurIPS · AlexNet 原论文", "https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"],
    related: "imagenet", aliases: "深度学习 CNN 计算机视觉 图像分类 Hinton",
  },
  {
    id: "gan", year: 2014, name: "生成对抗网络 GAN",
    question: "没有一张标准答案，怎么教机器画图？",
    story: "古德费洛等人让两个网络一起练习。一个从随机数出发生成图片，另一个看真实样本和生成样本，判断图片来自哪边。鉴别者发现的破绽，会成为生成者下一轮改进的线索。",
    impact: "生成一张新面孔时，没有唯一正确的像素排列。对抗训练给了模型一种学习途径，让它逐渐掌握一批样本共同呈现的特征。后来扩散模型用逐步去噪解决了类似的问题。",
    source: ["Goodfellow 等 · GAN 原论文", "https://arxiv.org/abs/1406.2661"],
    related: "diffusion", aliases: "图像生成 生成式 AI Generative Adversarial Networks",
  },
  {
    id: "attention", year: 2014, name: "机器翻译中的注意力",
    question: "翻译长句时，能不能随时回看原文？",
    story: "早期一些翻译模型要先把整个句子压缩成一份固定长度的记录，再据此翻译。句子越长，细节越容易丢。Bahdanau 等人提出，让模型每生成一个词，都重新给原句各位置分配权重。",
    impact: "译到人名时可以更多参考原文的人名，译到动作时再把关注点移过去。这个模型仍然使用循环网络。三年后，Transformer 把注意力放到了架构中心。",
    source: ["Bahdanau 等 · 2014 年预印本", "https://arxiv.org/abs/1409.0473"],
    related: "transformer", aliases: "Attention 注意力机制 RNN",
  },
  {
    id: "alphago", year: 2016, name: "AlphaGo 对阵李世石",
    question: "围棋下法那么多，机器怎么挑出好棋？",
    story: "AlphaGo 以 4 比 1 战胜李世石。在棋盘上，策略网络帮助它挑出值得考虑的落点，价值网络帮它估计局面胜算，再结合树搜索向前推演。",
    impact: "它先从人类棋谱学习，再通过自我对弈改进。回看 1997 年的深蓝，两者都要搜索。这里的变化是，搜索方向和局面判断也能从大量对局里学出来。",
    source: ["Google DeepMind · AlphaGo", "https://deepmind.google/research/alphago/"],
    related: "deep-blue", aliases: "强化学习 围棋 蒙特卡洛树搜索 深度学习",
  },
  {
    id: "transformer", year: 2017, name: "Transformer 架构",
    question: "读一句话，为什么不必从头排到尾？",
    story: "“小林把奖杯放进箱子，因为它太贵重了。”读到“它”时，前面的“奖杯”很重要。Transformer 用自注意力，让句子里的位置直接从其他相关位置收集信息，再用位置信息保留语序。",
    impact: "在训练时，一层中的多个位置可以同时计算，远隔很长的词也能直接建立联系。这给扩大训练规模创造了条件。像 GPT 这样的模型在生成回答时，仍然通常要逐个生成词元。",
    source: ["Vaswani 等 · Attention Is All You Need", "https://arxiv.org/abs/1706.03762"],
    related: "gpt", aliases: "变换器 自注意力 架构",
  },
  {
    id: "gpt", year: 2018, name: "初代 GPT",
    question: "练习续写，为什么也能帮上分类的忙？",
    story: "“这家店我再也不想……”要猜后面的词，模型得从上下文里学到语气和含义。初代 GPT 先读大量没有人工标签的文本、练习预测下一个词元，再用少量有标签的任务数据继续训练。",
    impact: "这样一来，判断评论情绪、处理问答等任务可以共用同一个训练起点。当时通常还要为具体任务调整模型。到了 GPT-3，研究者尝试把任务示例直接写进输入里。",
    source: ["OpenAI · 生成式预训练研究", "https://openai.com/index/language-unsupervised/"],
    related: "gpt-3", aliases: "GPT-1 Generative Pretraining 预训练 微调 大语言模型",
  },
  {
    id: "bert", year: 2018, name: "BERT 双向预训练",
    question: "猜一个空格，左右两边能一起看吗？",
    story: "“他去银行取了［空格］，付了房租。”前面的“银行”和后面的“房租”都能帮你猜词。BERT 在训练时遮住部分词元，让模型结合左右两边的信息还原它们。",
    impact: "这很适合在一段已经给出的文字里判断含义、定位答案。对照同年的 GPT 就能看出，同样用 Transformer，换一种练习题，模型擅长处理的任务也会有所不同。",
    source: ["Devlin 等 · BERT 原论文", "https://arxiv.org/abs/1810.04805"],
    related: "gpt", aliases: "掩码语言模型 完形填空",
  },
  {
    id: "rag", year: 2020, name: "检索增强生成 RAG",
    question: "知识更新了，每次都要重训模型吗？",
    story: "问“博物馆周一开门吗”，只靠训练时记住的信息，可能得到去年的开放安排。RAG 论文把检索和生成结合起来，让模型回答时还能参考从外部资料库找到的段落。",
    impact: "资料库可以单独更新，回答也有了可供追溯的依据。要是搜到了另一家同名博物馆，答案仍会错。排查时就得分别检查找到了什么、模型又怎样用了它。",
    source: ["Lewis 等 · RAG 原论文", "https://arxiv.org/abs/2005.11401"],
    related: "deep-research", aliases: "Retrieval-Augmented Generation 知识库 幻觉",
  },
  {
    id: "gpt-3", year: 2020, name: "GPT-3 与少样本学习",
    question: "只给几个例子，模型就知道怎么答吗？",
    story: "先写“苹果 / 水果，胡萝卜 / 蔬菜”，再给出“梨 / ”。模型可以沿用输入里的格式接出“水果”。GPT-3 的研究系统测试了这种做法，在翻译、问答等任务中直接把示例放进上下文。",
    impact: "使用者可以靠文字和例子说明任务，期间无需更新模型参数。这也解释了为什么换一种提示方式，答案可能变好，而开一段新对话，刚才的示范又不见了。",
    source: ["Brown 等 · GPT-3 论文", "https://arxiv.org/abs/2005.14165"],
    related: "chatgpt", aliases: "GPT3 few shot 上下文学习 提示词 Prompt 大语言模型",
  },
  {
    id: "diffusion", year: 2020, name: "扩散模型 DDPM",
    question: "从一片雪花点，怎么画出一张脸？",
    story: "训练时，研究者给清晰图片加入不同程度的随机噪声，让网络练习识别噪声。生成时从一片随机噪声开始，模型反复做小幅修正，轮廓和细节就逐步浮现出来。",
    impact: "Ho 等人的工作展示了这种方法生成高质量图像的潜力。它把复杂的画图任务拆成了一系列去噪步骤。要按文字要求画出指定场景，还要给这个过程加入文字条件。",
    source: ["Ho 等 · DDPM 论文", "https://arxiv.org/abs/2006.11239"],
    related: "gan", aliases: "Diffusion 图像生成 生成式 AI",
  },
  {
    id: "react", year: 2022, name: "ReAct 推理与行动",
    question: "查到一半发现线索不对，AI 能换路吗？",
    story: "要查某部电影导演的出生地，得先找对电影，再查导演。遇到两部同名电影，还得回去核对年份。ReAct 让语言模型交替安排下一步、执行动作，再根据工具返回的新信息调整计划。",
    impact: "系统可以先做一步，看见结果再决定下一步。这是今天许多语言模型智能体的基本做法之一。它也带来了新的评价问题，每一步说得通，最后真的找对人了吗？",
    source: ["Yao 等 · ReAct 预印本", "https://arxiv.org/abs/2210.03629"],
    related: "deep-research", aliases: "AI Agent 智能体 工具调用",
  },
  {
    id: "chatgpt", year: 2022, name: "ChatGPT 开放试用",
    question: "从能续写到能听懂修改意见，变了什么？",
    story: "先让它写一封请假邮件，再补一句“短一点，别提原因”。ChatGPT 把多轮对话做成了普通人可以直接试用的界面。训练中，人类示范怎样回答，也比较同一问题下哪些回答更合适。",
    impact: "用户可以边看结果边补充要求。和早期 ELIZA 一样，流畅的交流很容易赢得信任。即使模型更擅长遵循指令，它仍可能给出听起来很合理的错误答案。",
    source: ["OpenAI · ChatGPT 发布说明", "https://openai.com/index/chatgpt/"],
    related: "eliza", aliases: "RLHF 人类反馈强化学习 对话助手 大模型",
  },
  {
    id: "gpt-4o", year: 2024, name: "GPT-4o 与多模态",
    question: "把声音先转成文字，会丢掉什么？",
    story: "“真不错”可以是赞叹，也可以是讽刺。只把转写文本交给语言模型，语调、停顿和背景声就可能丢失。GPT-4o 的研究团队把文本、视觉和音频放进同一个模型端到端训练。",
    impact: "模型有机会把看到的画面和听到的语气一起用于判断。人机对话也因此可以围绕眼前的图像展开。保留更多线索，依然不能保证每次都猜对说话者的意思。",
    source: ["OpenAI · GPT-4o 发布说明", "https://openai.com/index/hello-gpt-4o/"],
    related: "chatgpt", aliases: "Multimodal GPT4o 语音 视觉",
  },
  {
    id: "mcp", year: 2024, name: "模型上下文协议 MCP",
    question: "每换一个 AI 助手，日历都要重新接一遍吗？",
    story: "一个应用要接日历、文档和数据库，另一个应用也想用同样的工具。Anthropic 发布的 MCP 约定了一套通用的通信方式，让兼容的应用能发现服务提供了哪些工具，以及如何调用它们。",
    impact: "同一套连接可以被多个兼容应用复用。协议解决了“怎么接”的问题。至于能读哪份文档、能否代发会议邀请，仍要由权限和确认机制来管。",
    source: ["Anthropic · MCP 发布说明", "https://www.anthropic.com/news/model-context-protocol"],
    related: "react", aliases: "Model Context Protocol 工具调用 Agent 智能体",
  },
  {
    id: "deepseek-r1", year: 2025, name: "DeepSeek-R1",
    question: "只告诉模型答得对不对，它能学会检查吗？",
    story: "一道数学题可能有好几种解法，最终结果却容易核验。DeepSeek 团队在 R1-Zero 实验里，用强化学习奖励可验证的正确答案和指定格式，观察到模型逐渐出现回看、检查和尝试其他解法的行为。",
    impact: "当结果容易验证时，反馈可以帮助模型探索解题策略。正式的 R1 还加入了示范数据和多阶段训练。对于没有明确标准答案的开放问题，怎样给出可靠反馈仍很难。",
    source: ["DeepSeek 团队 · R1 论文", "https://arxiv.org/abs/2501.12948v1"],
    related: "alphago", aliases: "深度求索 推理模型 强化学习",
  },
  {
    id: "deep-research", year: 2025, name: "深度研究工具",
    question: "查一份资料和做一次调研，差在哪儿？",
    story: "比较两座城市的房租，第一轮检索可能找到一个按月、一个按周的数字，还得再核对房型和时间。OpenAI 推出的 deep research 会连续搜索、阅读网页和文件，根据中途发现的线索调整调查方向。",
    impact: "这类智能体把多步检索和整理资料放进同一次任务里。验收一份报告时，读者仍需要打开引用，确认资料确实支持结论，比较的口径也一致。",
    source: ["OpenAI · 深度研究发布说明", "https://openai.com/index/introducing-deep-research/"],
    related: "rag", aliases: "Agent Deep Research 智能体 工具调用",
  },
  {
    id: "agent-teams", year: 2026, name: "多个智能体协作编程",
    question: "16 个 AI 一起写代码，谁来判断写对了？",
    story: "Anthropic 公布了一次实验。16 个智能体在同一个代码库里分工，用 Rust 编写能把 C 语言程序翻译成机器代码的编译器。团队报告，这个编译器已经能在多种处理器架构上构建 Linux 内核。",
    impact: "研究者花了大量精力设计测试，让每个智能体都能看见改动是否有效。这仍是一项有条件的工程实验。把任务拆开只是第一步，还要能验证合起来的结果。",
    source: ["Anthropic · 并行编程实验", "https://www.anthropic.com/research/building-c-compiler"],
    related: "react", aliases: "Claude Agent Teams 多智能体 协作 编译器",
  },
];

export function eraFor(event: Milestone) {
  return eras.reduce<(typeof eras)[number]>((best, era) => event.year >= era.start ? era : best, eras[0]);
}

export function searchHistory(value: string) {
  const normalize = (s: string) => s.normalize("NFKC").toLowerCase().replace(/[\s-]/g, "");
  const term = normalize(value);
  const year = term.match(/^(\d{4})年?$/);
  if (year) return milestones.filter(event => event.year === Number(year[1]));
  // A named milestone should come before a passing mention in another story.
  const titles: Milestone[] = [], mentions: Milestone[] = [];
  for (const event of milestones) {
    if ([event.name, String(event.year), event.aliases ?? ""].some(s => normalize(s).includes(term))) {
      titles.push(event);
    } else if ([event.question, event.story, event.impact].some(s => normalize(s).includes(term))) {
      mentions.push(event);
    }
  }
  return [...titles, ...mentions];
}
