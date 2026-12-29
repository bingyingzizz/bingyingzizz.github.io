# 整数幂　`def.power`
整数幂 $a^{n}$
layer 8 · 定义 · 实数的运算与不等式 · 数学分析
[在星图里打开](../#n=def.power)　·　[节点索引](../index.md)

相关性质与结果 · [非负底数的正整数幂严格递增](./prop.nonnegative-power-monotone.md) · [指数律与幂的单调性](./prop.power-rules.md)

设 $A$ 是含幺环（不要求交换），$a\in A$。对非负整数指数递推定义

$$a^0:=1,\qquad a^{n+1}:=a^n a\quad(n\in\mathbb N).$$

若存在 $b\in A$ 使 $ab=ba=1$，则称 $a$ 为可逆元，并记其逆为 $a^{-1}=b$。这样的 $b$ 唯一：若 $c$ 也满足 $ac=ca=1$，则 $b=b(ac)=(ba)c=c$。此时对正整数 $n$ 定义负整数幂

$$a^{-n}:=(a^{-1})^n.$$

零次幂为空乘积，包括 $0^0=1$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.power.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.power.3.md)

refs: Lang, Algebra, Ch. I；J. S. Milne, Group Theory, v4.01 (2025-11-06), 1.2(c), pp. 8–9, and monoids, pp. 10–11（有限乘积；可逆元负幂见群情形）

> 说明见 `notes/def.power.md`

引用：`def.power`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
