# 积分给出绝对连续测度 $\implies$ 积分的绝对连续性
`imp.integral-ac-continuity` · 推出 · strong 边 · 根 `../`

`prop.integral-gives-ac` 积分给出绝对连续测度 + `thm.ac-epsilon-delta` 绝对连续的 ε–δ 刻画 + `prop.integral-abs-ineq` 积分绝对值不等式 → `cor.ac-integral-continuity` 积分的绝对连续性

取 $\lambda(E)=\int_E|f|\,d\mu$。它是有限正测度且 $\lambda\ll\mu$。给定 $\varepsilon>0$，将绝对连续性判据用于 $\varepsilon/2$，得 $\delta>0$。若 $\mu(E)<\delta$，则 $|\int_E f\,d\mu|\le\lambda(E)\le\varepsilon/2<\varepsilon$。
