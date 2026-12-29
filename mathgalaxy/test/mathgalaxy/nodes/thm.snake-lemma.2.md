# 蛇引理　`thm.snake-lemma`　·　续页（第 2 页）
[在星图里打开](../#n=thm.snake-lemma)　·　第 1 页 [nodes/thm.snake-lemma.md](./thm.snake-lemma.md)

## 陈述（续）
设 $\mathcal{A}$ 是阿贝尔范畴，下面这张交换图的两行都正合：

$$\begin{array}{ccccccccc} & & A & \xrightarrow{f} & B & \xrightarrow{g} & C & \longrightarrow & 0 \\[2pt] & & {\scriptstyle a}\big\downarrow & & {\scriptstyle b}\big\downarrow & & {\scriptstyle c}\big\downarrow & & \\[2pt] 0 & \longrightarrow & A' & \xrightarrow{f'} & B' & \xrightarrow{g'} & C' & & \end{array}$$

则存在由该交换图自然确定的**连接态射** $\delta : \ker c \to \operatorname{coker} a$，使序列

$$\ker a \to \ker b \to \ker c \xrightarrow{\;\delta\;} \operatorname{coker} a \to \operatorname{coker} b \to \operatorname{coker} c$$

正合。对于上述交换图之间的态射，核与余核上的诱导态射和连接态射组成交换方块。

> 续见 [nodes/thm.snake-lemma.3.md](./thm.snake-lemma.3.md)
