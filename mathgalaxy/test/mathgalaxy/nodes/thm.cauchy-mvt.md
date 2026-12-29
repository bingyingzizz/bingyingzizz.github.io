# Cauchy 中值定理　`thm.cauchy-mvt`
Cauchy 中值定理（广义中值定理）
layer 30 · 定理 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=thm.cauchy-mvt)　·　[节点索引](../index.md)

特例 · [Lagrange 中值定理](./thm.mvt.md)
进一步的特例 · [Rolle 中值定理](./thm.rolle.md)

设 $a<b$，实值函数 $f,g$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导。则存在 $\xi\in(a,b)$ 使

$$(f(b)-f(a))g'(\xi)=(g(b)-g(a))f'(\xi).$$

若 $g'$ 在 $(a,b)$ 上处处非零，则 $g(b)\ne g(a)$，此时可写成

$$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cauchy-mvt.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.cauchy-mvt.4.md)

refs: J. Lebl, Basic Analysis I, v6.3, Theorem 4.2.5, p. 165（交叉相乘形式）

## 说明
交叉相乘形式不要求 $g'$ 非零。取 $g(t)=t$ 就得到 Lagrange 中值定理。对复值函数，即使 $g'$ 处处非零，两端也可能等值。

引用：`thm.cauchy-mvt`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
