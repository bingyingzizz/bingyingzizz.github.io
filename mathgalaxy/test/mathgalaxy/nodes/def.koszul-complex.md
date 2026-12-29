# Koszul 复形　`def.koszul-complex`
Koszul 复形
layer 19 · 定义 · 相干对偶 · 解析空间
[在星图里打开](../#n=def.koszul-complex)　·　[节点索引](../index.md)

设 $R$ 为交换含幺环，$E$ 为 $R$ 上的含幺模，$\varphi:E\to R$ 为模同态。Koszul 复形 $K(\varphi)$ 是上链复形，以外幂 $\bigwedge_R^jE$ 为第 $-j$ 次项，其微分为次数一的分次反导子，在 $E$ 上等于 $\varphi$，即
$$d(e_1\wedge\cdots\wedge e_j)=\sum_{i=1}^j(-1)^{i-1}\varphi(e_i)e_1\wedge\cdots\wedge\widehat{e_i}\wedge\cdots\wedge e_j.$$
该公式对交错张量良定义；两次删去不同因子的项成对抵消，故 $d^2=0$。当 $E=R^c$ 且 $\varphi(e_i)=s_i$ 时，记作 $K_R(s_1,\ldots,s_c)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.koszul-complex.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.koszul-complex.3.md)

refs: The Stacks Project, Definitions 15.29.1–15.29.2, https://stacks.math.columbia.edu/tag/0621

> 说明见 `notes/def.koszul-complex.md`

引用：`def.koszul-complex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
