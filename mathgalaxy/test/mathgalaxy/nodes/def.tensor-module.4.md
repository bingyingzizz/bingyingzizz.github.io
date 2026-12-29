# 张量积　`def.tensor-module`　·　续页（第 4 页）
[在星图里打开](../#n=def.tensor-module)　·　第 1 页 [nodes/def.tensor-module.md](./def.tensor-module.md)　·　上一页 [nodes/def.tensor-module.3.md](./def.tensor-module.3.md)

## 陈述（续）
设 $R$ 是含幺环，$M$ 是右 $R$-模、$N$ 是左 $R$-模。取以 $M \times N$ 为基的自由阿贝尔群 $F := \mathbb{Z}^{(M \times N)}$，令 $K \subseteq F$ 是由形如

$$(m + m_{1},\ n) - (m,\ n) - (m_{1},\ n), \qquad (m,\ n + n_{1}) - (m,\ n) - (m,\ n_{1}), \qquad (m r,\ n) - (m,\ r n)$$

的一切元素（$m, m_{1} \in M$、$n, n_{1} \in N$、$r \in R$）张成的子群。定义

$$M \otimes_{R} N := F / K, \qquad m \otimes n := [\,(m, n)\,].$$

前两类关系使纯张量映射分别可加，第三类给出平衡关系 $mr\otimes n=m\otimes rn$。商群由纯张量生成，且 $-(m\otimes n)=(-m)\otimes n$，所以每个元素都是纯张量的有限和。

> 续见 [nodes/def.tensor-module.5.md](./def.tensor-module.5.md)
