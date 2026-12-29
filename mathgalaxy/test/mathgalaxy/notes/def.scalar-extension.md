# 标量扩张　`def.scalar-extension`　·　说明
根 `../`

把标量从 $R$ 扩张到 $S$ 时，原模 $M$ 的元素通过 $m\mapsto1\otimes m$ 进入新模。这张映射不一定单射。例如对真双边理想 $I$ 取 $S=R/I$，它就是商映射 $M\to M/IM$，理想作用产生的元素都变成零。扩张标量的泛性质见 `prop.scalar-extension-adjunction`。

沿 $\mathbb R\to\mathbb C$ 扩张得到复化。若 $R$ 交换、$U$ 是含 $1$ 的乘性子集，沿 $R\to U^{-1}R$ 扩张就得到模的局部化。典范同构
$$(U^{-1}R)\otimes_R M\longrightarrow U^{-1}M,\qquad (a/u)\otimes m\longmapsto am/u$$
把 $1\otimes m$ 送到 $m/1$，证明见 `prop.module-localization-tensor`。若允许零环作目标，则 $I=R$ 或 $0\in U$ 时，新模都是零模，因为此时 $1=0$。例如对正整数 $n$ 取 $R=\mathbb Z$、$U=\{n^k:k\ge0\}$，就得到沿 $\mathbb Z\to\mathbb Z[1/n]$ 的标量扩张。

函子 $S\otimes_R-$ 总是右正合，它正合当且仅当 $S$ 作为右 $R$-模平坦。
