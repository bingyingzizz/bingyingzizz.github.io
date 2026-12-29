# 布尔代数与含幺布尔环的对应　`prop.boolean-ring-algebra`
布尔代数与有乘法单位元的布尔环互相确定
layer 10 · 命题 · Stone 与 Stonean · 拓扑学+抽象代数
[在星图里打开](../#n=prop.boolean-ring-algebra)　·　[节点索引](../index.md)

所属主题 · [布尔代数](./def.boolean-algebra.md)

有乘法单位元的布尔环与布尔代数可以在同一底集上互相构造，这里允许 $0=1$。

1. 设 $B$ 是有乘法单位元的布尔环。规定 $a\le b$ 当且仅当 $ab=a$，则 $B$ 成为布尔代数，且
$$a\wedge b=ab,\qquad a\vee b=a+b+ab,\qquad \neg a=1+a.$$
2. 设 $B$ 是布尔代数。规定
$$a+b=\bigl(a\wedge(\neg b)\bigr)\vee\bigl((\neg a)\wedge b\bigr),\qquad ab=a\wedge b,$$
则 $B$ 成为以 $1$ 为乘法单位元的布尔环。

两种构造互逆。在此对应下，保单位的环同态恰是布尔代数的同态。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.boolean-ring-algebra.2.md)

refs: S. Burris and H. P. Sankappanavar, A Course in Universal Algebra, Ch. IV, Theorem 2.3, pp. 123–125

> 说明见 `notes/prop.boolean-ring-algebra.md`

引用：`prop.boolean-ring-algebra`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
