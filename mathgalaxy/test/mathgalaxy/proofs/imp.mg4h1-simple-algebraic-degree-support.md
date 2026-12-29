# 把多项式商环的余式基搬到单扩张
`imp.mg4h1-simple-algebraic-degree-support` · 推出 · strong 边 · 根 `../`

`thm.simple-extension-structure` 单扩张的结构定理 + `prop.polynomial-quotient-basis` 多项式商环的余式基 → `thm.simple-algebraic-degree` 单生成代数扩张的次数公式

单扩张结构定理给出由求值诱导的同构 $F[x]/(m_{\alpha,F})\to F(\alpha)$。它固定 $F$，所以也保持 $F$-线性组合。多项式商环的余式基在此同构下恰好映到 $1,\alpha,\ldots,\alpha^{d-1}$，故这组向量是基。数出基向量即得扩张次数。

> 若 $\alpha$ 的极小多项式为 $d$ 次，则 $1,\alpha,\ldots,\alpha^{d-1}$ 是 $F(\alpha)$ 的 $F$-基，故 $[F(\alpha):F]=d$。
