# 先取本原元，再用单扩张判据
`imp.separable-intermediate-primitive` · 推出 · strong 边 · 根 `../`

`thm.primitive-element` 本原元定理 + `thm.simple-iff-finite-intermediate-fields` 单扩张与中间域有限性 → `cor.separable-finite-intermediate-fields` 有限可分扩张只有有限个中间域

由 `thm.primitive-element`，有限可分扩张 $K/F$ 可写成 $K=F(\alpha)$。由于扩张有限，应用 `thm.simple-iff-finite-intermediate-fields` 的正向蕴含，便知中间域只有有限多个。

> 结论：有限可分扩张 $K/F$ 只有有限多个中间域。
