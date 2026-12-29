# 阶乘的素因子指数公式　`prop.legendre-factorial`
Legendre 公式：素数在阶乘中的指数
layer 22 · 命题 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=prop.legendre-factorial)　·　[节点索引](../index.md)

设 $p$ 为素数，$m\ge0$ 为整数。则
$$\operatorname{ord}_p(m!)=\sum_{k\ge1}\left\lfloor\frac{m}{p^k}\right\rfloor.$$
满足 $p^k>m$ 的项都为零，所以右端是有限和。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.legendre-factorial.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.legendre-factorial.4.md)

refs: F. Al-Faisal, PM340 Number Theory notes, Example 5.7, p. 29（m=0 由空阶乘另证）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf#page=29

## 说明
取 $p=2$、$m=10$，指数为 $5+2+1=8$。对所有素数 $p$ 将两边乘以 $\log p$ 再相加，就回到 `prop.mangoldt-divisor-sum` 中 $\log(m!)$ 的展开式。

引用：`prop.legendre-factorial`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
