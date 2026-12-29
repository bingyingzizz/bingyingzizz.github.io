# 积分的线性与区间可加　`prop.integral-linear`
积分的线性性与区间可加性
layer 25 · 命题 · Riemann 积分 · 数学分析
[在星图里打开](../#n=prop.integral-linear)　·　[节点索引](../index.md)

设 $f, g$ 在 $[a, b]$ 上可积，$c \in \mathbb{R}$。则 $f + g$ 与 $cf$ 都可积，且

$$\int_a^b (f + g) = \int_a^b f + \int_a^b g, \qquad \int_a^b cf = c\int_a^b f$$

并且对 $a < c < b$：$f$ 在 $[a, b]$ 上可积，当且仅当它在 $[a, c]$ 与 $[c, b]$ 上分别可积，此时

$$\int_a^b f = \int_a^c f + \int_c^b f$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.integral-linear.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.integral-linear.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 5.2.1–5.2.4

## 说明
对两个可积函数，分母的绝对值有正下界是商可积的充分条件，因为此时倒数函数的振幅可由分母的振幅乘以常数控制。这个条件并非必要。例如在 $[0,1]$ 上令 $g(0)=1$、$g(x)=x$（$x>0$），则 $g/g$ 恒为一。

引用：`prop.integral-linear`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
