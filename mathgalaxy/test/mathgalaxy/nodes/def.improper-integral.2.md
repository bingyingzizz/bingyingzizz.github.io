# 反常积分　`def.improper-integral`　·　续页（第 2 页）
[在星图里打开](../#n=def.improper-integral)　·　第 1 页 [nodes/def.improper-integral.md](./def.improper-integral.md)

## 陈述（续）
**无穷区间**：若 $f$ 在每个 $[a, R]$（$R>a$）上可积，定义

$$\int_a^{+\infty} f := \lim_{R \to +\infty} \int_a^{R} f$$

（极限存在且有限时称**收敛**，否则称发散）。

**有限端点**：设 $f$ 定义在 $[a,b)$ 上，可以有界也可以无界。若它在每个 $[a, b - \varepsilon]$（$0<\varepsilon<b-a$）上可积，定义

$$\int_a^{b} f := \lim_{\varepsilon \to 0^{+}} \int_a^{b - \varepsilon} f$$

> 续见 [nodes/def.improper-integral.3.md](./def.improper-integral.3.md)
