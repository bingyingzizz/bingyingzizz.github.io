# 下有界复形的超上同调谱序列　`prop.hypercohomology-spectral`
下有界复形的超上同调谱序列
layer 31 · 命题 · 过滤与谱序列 · 同调代数
[在星图里打开](../#n=prop.hypercohomology-spectral)　·　[节点索引](../index.md)

设 $\mathcal A,\mathcal B$ 为阿贝尔范畴，$\mathcal A$ 有足够多内射对象，$G:\mathcal A\to\mathcal B$ 为左正合加法函子。对下有界复形 $K^\bullet$，有收敛谱序列
$$E_2^{p,q}=R^pG(H^q(K^\bullet))\Longrightarrow H^{p+q}(RG(K^\bullet)).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.hypercohomology-spectral.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.hypercohomology-spectral.5.md)

refs: Stacks Project, Lemma 13.21.3 (Tag 015J), second spectral sequence, https://stacks.math.columbia.edu/tag/015J

## 说明
$p$ 记录内射消解次数，$q$ 记录原复形次数。原复形可以从负次数开始。把它取成推前内射复形，就得到 `thm.leray-spectral-sequence`。

引用：`prop.hypercohomology-spectral`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
