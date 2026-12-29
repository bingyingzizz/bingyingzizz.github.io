# 有限生成代数的解析环　`thm.za-analytic`　·　说明
根 `../`

从同一个离散交换环 $A$ 出发，有两种指定自由模的方式。若 $C(S,\mathbb Z)$ 的基以 $I$ 为指标，两者之间的映射写成
$$(A,\mathbb Z)_{\blacksquare}[S]\longrightarrow A_{\blacksquare}[S],
\qquad \left(\prod_I\mathbb Z\right)\otimes_{\mathbb Z} A\longrightarrow\prod_I A.$$
函子 $j^*$ 沿这次结构变化作完备化，$j_*$ 忘掉额外条件。$j_!$ 与 $j_*$ 方向相同，却是 $j^*$ 的两个不同侧的伴随。

证明中核心的一元计算是用无穷远处的 Laurent 级数描述余核。向任意多项式底环推广时，还需要相对版本的消没与局部化计算，详见第八讲附录。

这里是同一底层环的两种解析结构之间的代数伴随；不预先假设存在概形或 adic 开浸入，后来相干对偶的几何解释另见 `prop.open-immersion-shriek`。相对推广的完整一般版本为 Scholze 第八讲附录 Theorem 8.13(i)–(ii)，本节点陈述只取绝对情形。
