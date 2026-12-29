# Leray 谱序列　`thm.leray-spectral-sequence`
$E^{p,q}_{2} = H^{p}\bigl(X', R^{q}f_{*}M^{\bullet}\bigr) \implies H^{p+q}\bigl(f^{-1}X', M^{\bullet}\bigr)$
layer 32 · 定理 · 层上同调 · 同调代数
[在星图里打开](../#n=thm.leray-spectral-sequence)　·　[节点索引](../index.md)

设 $f:\mathcal T\to\mathcal T'$ 是 Grothendieck 拓扑斯的态射，$X'\in\mathcal T'$，$M^\bullet$ 为下有界阿贝尔层复形。存在谱序列
$$E_2^{p,q}=H^p(X',R^q f_*M^\bullet)\Longrightarrow H^{p+q}(f^{-1}X',M^\bullet).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.leray-spectral-sequence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.leray-spectral-sequence.5.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 7.56, p. 142

## 说明
关键条件是 $f_*$ 保内射，因而将内射对象送到目标截面函子的无环对象。对单层，这是 Grothendieck 谱序列的直接应用；对下有界复形，使用 Cartan–Eilenberg 双消解获得同样的比较。

引用：`thm.leray-spectral-sequence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
