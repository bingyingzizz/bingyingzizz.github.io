# 积分的保序与估计　`prop.integral-order`
保序性、绝对值不等式与基本估计
layer 26 · 命题 · Riemann 积分 · 数学分析
[在星图里打开](../#n=prop.integral-order)　·　[节点索引](../index.md)

设 $f, g$ 在 $[a, b]$ 上可积。

- **保序**：若 $f(x) \le g(x)$ 处处成立，则 $\int_a^b f \le \int_a^b g$；特别地 $f \ge 0 \implies \int_a^b f \ge 0$。
- **绝对值**：$|f|$ 可积，且

$$\Bigl| \int_a^b f \Bigr| \le \int_a^b |f|$$

- **基本估计**：若 $|f(x)| \le M$ 处处成立，则 $\bigl| \int_a^b f \bigr| \le M\,(b - a)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.integral-order.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.integral-order.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 5.2.6

## 说明
若只在一点有严格不等式，积分仍可相等，例如零函数与单点的示性函数。Riemann 可积和 Lebesgue 可积都推出绝对值可积。前者的逆命题不成立，例如在有理点取一、无理点取负一的函数。

引用：`prop.integral-order`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
