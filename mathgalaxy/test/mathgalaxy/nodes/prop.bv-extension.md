# 有界变差函数的限制与常值延拓　`prop.bv-extension`
有界变差函数的限制与常值延拓
layer 21 · 命题 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=prop.bv-extension)　·　[节点索引](../index.md)

所属主题 · [有界变差函数](./def.bounded-variation.md)

设 $a\le b$ 为有限实数。实轴上的 $BV$ 函数限制到 $[a,b]$ 后仍有界变差。反之，将 $f\in BV([a,b])$ 在两侧分别以 $f(a),f(b)$ 延拓为 $H$，则 $T_H(+\infty)=\operatorname{Var}_{[a,b]}(f)$。

## 为什么成立（入边，证明在 proofs/）
- [`def.bounded-variation`](../nodes/def.bounded-variation.md) 有界变差函数：把分点截到原区间　[proofs/imp.bv-extension.md](../proofs/imp.bv-extension.md)

- …另有入边，续页见 [第 2 页](./prop.bv-extension.2.md)

## 它能推出什么 / 谁在用它
- ⇒ [`thm.ftc-lebesgue`](../nodes/thm.ftc-lebesgue.md) 微积分基本定理（Lebesgue 版）

refs: Folland, Real Analysis, §3.5

引用：`prop.bv-extension`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
