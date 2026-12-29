# MCT $\implies$ Fatou 引理
`imp.fatou` · 推出 · strong 边 · 根 `../`

`prop.measurable-level-sets` 实值与扩充实值函数的水平集判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `thm.mct` 单调收敛定理 → `lem.fatou` Fatou 引理

$$\int \liminf_{n\to\infty} f_n = \int \lim_{n\to\infty} g_n = \lim_{n\to\infty} \int g_n \le \lim_{n\to\infty} \inf_{k \ge n} \int f_k = \liminf_{n\to\infty} \int f_n$$

∎

关键是把下极限写为尾部下确界的递增极限。

> 把每一项换成从该项开始的尾部下确界，就得到了可用 MCT 的递增列。
