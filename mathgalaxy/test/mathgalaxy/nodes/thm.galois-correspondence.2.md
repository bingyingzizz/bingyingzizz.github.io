# Galois 基本定理　`thm.galois-correspondence`　·　续页（第 2 页）
[在星图里打开](../#n=thm.galois-correspondence)　·　第 1 页 [nodes/thm.galois-correspondence.md](./thm.galois-correspondence.md)

## 陈述（续）
设 $K/F$ 是**有限 Galois 扩张**，$G = \operatorname{Gal}(K/F)$。则

- 映射 $E \mapsto \operatorname{Gal}(K/E)$ 给出「中间域 $F \subseteq E \subseteq K$」与「$G$ 的子群」之间的**反序双射**，逆映射为 $H\mapsto K^H$，即取不动域
（$E_{1} \subseteq E_{2} \iff \operatorname{Gal}(K/E_{1}) \supseteq \operatorname{Gal}(K/E_{2})$）；
- $[K:E] = |\operatorname{Gal}(K/E)|$，且 $[E:F] = [G : \operatorname{Gal}(K/E)]$；
- $E/F$ 是**正规**扩张 $\iff \operatorname{Gal}(K/E) \trianglelefteq G$。此时限制同态的核是 $\operatorname{Gal}(K/E)$，像是整个 $\operatorname{Gal}(E/F)$，因而诱导群同构
$$\operatorname{Gal}(E/F) \;\cong\; G \big/ \operatorname{Gal}(K/E).$$

> 续见 [nodes/thm.galois-correspondence.3.md](./thm.galois-correspondence.3.md)
