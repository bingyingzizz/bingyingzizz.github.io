# 散度定理　`thm.divergence-theorem`　·　说明
根 `../`

**它不是新定理**：证明就是把 `thm.stokes` 用在 $\omega = \iota_{X}\mathrm{d}V$ 上。所以「微积分基本定理 / Stokes / 散度定理 / Green / Kelvin–Stokes」这些公式可通过不同的维数及形式选择联系起来。

**符号的两个来源**：$N$ 必须朝**外**，$\partial M$ 必须取**诱导**定向（外法向在前）。两个约定缺一个，整体就差一个负号 —— 而所有二、三维的特例都仍然「看起来对」，所以这个错误特别难查。两个约定一起固定符号：诱导定向由 `thm.stokes` 的陈述给出，外法向由本定理的陈述给出。

**Green 公式**：在紧致情形对光滑函数取 $X = \nabla u$（$\nabla$ 取 $g$ 的梯度），得 $\int_{M}\Delta u\,\mathrm{d}V = \int_{\partial M}\partial_{N}u\,\mathrm{d}A$。更一般的分部积分公式见 Green 第一公式，两个函数互换后边界项的关系见 Green 第二公式。

> 续见 notes/thm.divergence-theorem.2.md
