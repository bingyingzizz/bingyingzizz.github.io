# 筛　`def.sieve`　·　续页（第 2 页）
[在星图里打开](../#n=def.sieve)　·　第 1 页 [nodes/def.sieve.md](./def.sieve.md)

## 陈述（续）
设 $X \in \mathcal{C}$。

$X$ 上的**筛**是预层 $h_{X} = \operatorname{Hom}_{\mathcal{C}}(-, X)$ 的一个子函子 $R \subseteq h_{X}$：对每个 $X'$ 给一个子集 $R(X') \subseteq \operatorname{Hom}_{\mathcal{C}}(X', X)$，使得只要 $f \in R(X')$，任何 $g : X'' \to X'$ 都满足 $f \circ g \in R(X'')$。

一族态射 $(f_{i} : X_{i} \to X)_{i \in I}$ **生成的筛**是

$$S = \{\, g : Y \to X \ \mid\ \exists i,\ \exists h : Y \to X_{i},\ g = f_{i} \circ h \,\}$$

> 续见 [nodes/def.sieve.3.md](./def.sieve.3.md)
