# 两次 Čech 构造与层化的泛性质
`imp.sheafification` · 推出 · strong 边 · 根 `../`

`def.cech-functor` Čech 函子 + `prop.cech-properties` Čech 函子的性质 + `def.adjoint` 伴随函子 + `def.sheaf` 层 + `def.separated-presheaf` 分离预层 → `thm.sheafification` 层化

**泛性质。** 设 $F$ 是层，先证 $\eta_T$ 诱导 $\operatorname{Hom}(\widehat{H}T,F)\cong\operatorname{Hom}(T,F)$。
- 存在：给定 $\alpha:T\to F$，令 $\beta=\eta_F^{-1}\circ\widehat{H}\alpha$。由 $\eta$ 的自然性，$\beta\circ\eta_T=\alpha$。
- 唯一：$\widehat{H}T(X)$ 的元素是某个覆盖筛 $R$ 上的 $t:R\to T$ 的类 $[t]$。对 $(f:Y\to X)\in R$，$f^{*}R$ 是 $Y$ 的极大筛，故 $[t]|_f=\eta_T(t(f))$。若 $\beta\eta_T=\alpha$，则 $\beta([t])|_f=\alpha(t(f))$ 对一切 $f\in R$ 成立；$F$ 分离，所以 $\beta([t])$ 被唯一确定。

> 续见 proofs/imp.sheafification.3.md
