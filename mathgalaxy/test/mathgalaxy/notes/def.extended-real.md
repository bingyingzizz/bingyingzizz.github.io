# 扩充实数 [−∞,+∞]　`def.extended-real`　·　说明
根 `../`

测度与积分可以取 $+\infty$，例如 $\mathbb{R}$ 的 Lebesgue 测度就是 $+\infty$。

$\overline{\mathbb R}$ 的每个子集 $S$ 都有上确界与下确界。若 $S$ 没有实数上界，则 $\sup S=+\infty$。若 $S$ 有实数上界且含有实数，`thm.real-ordered-field` 的确界原理给出上确界。其余情形是 $S\subseteq\{-\infty\}$，此时 $\sup S=-\infty$。下确界由取相反数得到。特别地，空集的上确界是 $-\infty$，下确界是 $+\infty$。

约定 $0 \cdot (\pm\infty) = 0$ 用于积分，在无穷测度集上恒为零的函数积分为零。它不能代替极限运算，例如 $\frac1n\to0$、$n\to+\infty$，而 $\frac1n\cdot n\to1$。

$\overline{\mathbb R}$ 不是域，因为 $+\infty$ 没有加法逆元。
