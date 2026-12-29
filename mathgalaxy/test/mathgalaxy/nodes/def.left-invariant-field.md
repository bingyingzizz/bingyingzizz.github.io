# 左不变向量场　`def.left-invariant-field`
左不变向量场
layer 28 · 定义 · Lie 群 · 微分几何
[在星图里打开](../#n=def.left-invariant-field)　·　[节点索引](../index.md)

设 $G$ 是 Lie 群，$L_g$ 是左平移。向量场 $X\in\mathfrak X(G)$ 称为**左不变**，如果对一切 $g,h\in G$ 有

$$\mathrm d(L_g)_h(X_h)=X_{gh}.$$

对 $v\in T_eG$，令

$$\tilde v_g:=\mathrm d(L_g)_e(v)\qquad(g\in G),$$

称 $\tilde v$ 为由 $v$ **生成的左不变向量场**。它确实光滑且左不变，见 `prop.left-invariant-fields`。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.left-invariant-field.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.left-invariant-field.3.md)

refs: L. W. Tu, An Introduction to Manifolds, 2nd ed. (Universitext), §16.2, pp. 180–181（定义，原文不预设光滑）；J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., p. 189, (8.12) and p. 191, (8.13)

> 说明见 `notes/def.left-invariant-field.md`

引用：`def.left-invariant-field`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
