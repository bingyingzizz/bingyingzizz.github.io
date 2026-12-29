# 导数　`def.derivative`　·　续页（第 2 页）
[在星图里打开](../#n=def.derivative)　·　第 1 页 [nodes/def.derivative.md](./def.derivative.md)

## 陈述（续）
设 $F : (a, b) \to \mathbb{C}$，$x_0 \in (a, b)$。$F$ 在 $x_0$ **可导**，当且仅当极限

$$F'(x_0) := \lim_{h \to 0} \frac{F(x_0 + h) - F(x_0)}{h}$$

存在且有限，其中 $h$ 取使 $x_0+h\in(a,b)$ 的非零实数。`def.function-limit` 只规定实值函数的极限。这里保留它的量词，把函数值的误差改用复数的模，极限值也允许取复数。具体地说，对每个 $\varepsilon>0$ 都存在 $\delta>0$，使上述 $h$ 满足 $0<|h|<\delta$ 时

$$\left|\frac{F(x_0+h)-F(x_0)}{h}-F'(x_0)\right|<\varepsilon.$$

$F$ 取实值时，这就是实值差商的函数极限。极限值 $F'(x_0)$ 叫 $F$ 在 $x_0$ 的**导数**。

在 $(a, b)$ 上处处可导，就得到一个函数 $F'$；称 $F$ **可导**。

> 续见 [nodes/def.derivative.3.md](./def.derivative.3.md)
