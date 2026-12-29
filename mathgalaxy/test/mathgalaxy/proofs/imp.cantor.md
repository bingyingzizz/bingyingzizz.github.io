# 用对角集排除满射
`imp.cantor` · 推出 · strong 边 · 根 `../`

`def.power-set` 幂集 𝒫(X) + `ax.sep` 分离公理模式 + `ax.pair` 配对公理 → `thm.cantor` Cantor 定理

**① $\#A \le \#\mathcal{P}(A)$。** 对 $a\in A$，由配对公理可取单点集 $\{a\}$，它是 $A$ 的子集。映射 $a \mapsto \{a\}$ 是从 $A$ 到 $\mathcal{P}(A)$ 的单射，因为 $\{a\} = \{a'\} \implies a = a'$。

**② 不存在满射 $f : A \to \mathcal{P}(A)$。** 反设存在。用分离公理模式取对角集

$$D := \{ a \in A : a \notin f(a) \}$$

这是 $A$ 的一个子集，所以 $D \in \mathcal{P}(A)$。由满射性，存在 $a_0 \in A$ 使 $f(a_0) = D$。

**③ 矛盾。** 看 $a_0$ 属不属于 $D$：

- 若 $a_0 \in D$：由 $D$ 的定义 $a_0 \notin f(a_0) = D$，矛盾；
- 若 $a_0 \notin D = f(a_0)$：那么 $a_0$ 满足「$a \notin f(a)$」，按定义又该有 $a_0 \in D$，矛盾。

两种情形都矛盾，故不存在满射，更没有双射，即 $\#A \ne \#\mathcal{P}(A)$。结合 ① 得 $\#A < \#\mathcal{P}(A)$。∎

> 续见 proofs/imp.cantor.2.md
