# 凸函数的割线斜率判据　`prop.convex-secant-slopes`
凸性等价于割线斜率的单调性
layer 22 · 命题 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=prop.convex-secant-slopes)　·　[节点索引](../index.md)

所属主题 · [凸函数](./def.convex-function.md)

设 $I$ 是区间，$f:I\to\mathbb R$。对 $I$ 中的 $u<v$，记割线斜率 $R(u,v)=\dfrac{f(v)-f(u)}{v-u}$。以下三条等价。

1. $f$ 是凸函数。
2. 对 $I$ 中任意 $x<w<z$，有 $R(x,w)\le R(w,z)$。
3. 对 $I$ 中任意 $x<w<z$，有 $R(x,w)\le R(x,z)\le R(w,z)$。

把凸换成严格凸，并把各处的 $\le$ 都换成 $<$，三条仍然等价。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.convex-secant-slopes.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.convex-secant-slopes.3.md)

refs: W. Rudin, Principles of Mathematical Analysis, 3rd ed., Ch. 4, Exercise 23（开区间上凸函数的三斜率不等式，原书留作习题。反向与严格情形由本条证明）

> 说明见 `notes/prop.convex-secant-slopes.md`

引用：`prop.convex-secant-slopes`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
