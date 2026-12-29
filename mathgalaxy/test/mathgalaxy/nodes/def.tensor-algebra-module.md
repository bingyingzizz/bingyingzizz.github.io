# 模的张量代数　`def.tensor-algebra-module`
交换环上模的张量代数
layer 17 · 定义 · 模的张量积与标量限制 · 同调代数
[在星图里打开](../#n=def.tensor-algebra-module)　·　[节点索引](../index.md)

相关性质与结果 · [张量代数的万有性质](./prop.tensor-algebra-universal.md)

设 $R$ 为交换含幺环，$M$ 为其左模。以 $M^{\otimes_R 1}=M$、$M^{\otimes_R (n+1)}=M^{\otimes_R n}\otimes_R M$ 递归定义张量幂。定义张量代数
$$T_R(M)=\bigoplus_{n\ge0}M^{\otimes_R n},\qquad M^{\otimes_R0}=R.$$
零次分量按标量乘法作用，正次数纯张量的乘法是拼接因子。由张量积的结合律及万有性质，乘法良定、结合，且 $1_R$ 是单位。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.tensor-algebra-module.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.tensor-algebra-module.4.md)

refs: The Stacks Project, §10.13, Tensor algebra（开篇张量代数及外代数的构造）, Tag 00DM

> 说明见 `notes/def.tensor-algebra-module.md`

引用：`def.tensor-algebra-module`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
