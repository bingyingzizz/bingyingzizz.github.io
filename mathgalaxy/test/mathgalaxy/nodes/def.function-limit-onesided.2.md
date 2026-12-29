# 单侧极限　`def.function-limit-onesided`　·　续页（第 2 页）
[在星图里打开](../#n=def.function-limit-onesided)　·　第 1 页 [nodes/def.function-limit-onesided.md](./def.function-limit-onesided.md)

## 陈述（续）
设 $f:D\to\mathbb R$，$D\subseteq\mathbb R$，$L\in\mathbb R$，且 $x_0$ 是 $D\cap(-\infty,x_0)$ 的聚点。**左极限** $\lim_{x \to x_0^{-}} f(x) = L$ 指

$$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x\in D :\ x_0 - \delta < x < x_0 \implies |f(x) - L| < \varepsilon$$

若 $x_0$ 是 $D\cap(x_0,+\infty)$ 的聚点，把条件换成 $x_0 < x < x_0 + \delta$，就得到**右极限** $\lim_{x \to x_0^{+}} f(x) = L$ 的定义。

左、右极限就是把 $f$ 分别限制到 $D\cap(-\infty,x_0)$ 与 $D\cap(x_0,+\infty)$ 后，在 $x_0$ 处的函数极限。极限值为 $+\infty$ 或 $-\infty$ 时，误差条件也照函数极限的定义改写。

> 续见 [nodes/def.function-limit-onesided.3.md](./def.function-limit-onesided.3.md)
