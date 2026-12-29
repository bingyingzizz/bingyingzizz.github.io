# 张量代数的万有性质　`prop.tensor-algebra-universal`
张量代数的万有性质
layer 23 · 命题 · 模的张量积与标量限制 · 同调代数
[在星图里打开](../#n=prop.tensor-algebra-universal)　·　[节点索引](../index.md)

所属主题 · [模的张量代数](./def.tensor-algebra-module.md)

设 $R$ 为交换含幺环，$M$ 为其左模，$A$ 为含幺结合 $R$-代数。每个模同态 $f:M\to A$ 唯一延拓为保幺代数同态（即 $R$-线性并保持乘法和单位） $\widetilde f:T_R(M)\to A$。它在零次分量取结构映射，并满足
$$\widetilde f(m_1\otimes\cdots\otimes m_n)=f(m_1)\cdots f(m_n).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.tensor-algebra-universal.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.tensor-algebra-universal.5.md)

refs: The Stacks Project, §10.13, Tensor algebra, Tag 00DM, https://stacks.math.columbia.edu/tag/00DM（定义；万有性质由本条证明）

## 说明
张量代数是从含幺结合代数遗忘到模的函子的左伴随。不要求目标代数交换。

引用：`prop.tensor-algebra-universal`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
