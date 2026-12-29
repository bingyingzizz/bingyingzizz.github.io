# 指数律与幂的单调性　`prop.power-rules`
指数律
layer 13 · 命题 · 实数的运算与不等式 · 数学分析
[在星图里打开](../#n=prop.power-rules)　·　[节点索引](../index.md)

所属主题 · [整数幂](./def.power.md)

设 $A$ 是含幺环，$a,b\in A$，$m,n\in\mathbb Z$。则

$$a^{m+n}=a^ma^n,\qquad(a^m)^n=a^{mn}.$$

第一、二式在 $m,n$ 均非负时无附加条件；若其中有负数，则要求 $a$ 可逆。另若 $ab=ba$，则

$$(ab)^n=a^nb^n$$

（$n<0$ 时要求 $a,b$ 均可逆）。

若 $K$ 是有序域，$a>1$，则对任意整数 $m,n$ 有 $m<n\iff a^m<a^n$；若 $0<a<1$，则不等号反向；$a=1$ 时 $a^n=1$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.power-rules.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.power-rules.4.md)

refs: Lang, Algebra, Ch. I；J. S. Milne, Group Theory, v4.01 (2025-11-06), equation (4), p. 9（群中整数幂规则；环和有序域版本见此处证明）

> 说明见 `notes/prop.power-rules.md`

引用：`prop.power-rules`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
