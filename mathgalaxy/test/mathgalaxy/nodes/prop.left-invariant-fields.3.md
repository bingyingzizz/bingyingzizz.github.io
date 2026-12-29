# 左不变场的求值与括号　`prop.left-invariant-fields`　·　续页（第 3 页）
[在星图里打开](../#n=prop.left-invariant-fields)　·　第 1 页 [nodes/prop.left-invariant-fields.md](./prop.left-invariant-fields.md)　·　上一页 [nodes/prop.left-invariant-fields.2.md](./prop.left-invariant-fields.2.md)

## 陈述（续）
1. **求值给出同构**：$X \mapsto X_{e}$ 是左不变向量场的空间到 $\mathfrak{g}$ 的线性同构，逆映射把 $v$ 送到 $\tilde v$，其中 $\tilde v_g=\mathrm{d}(L_{g})_{e}(v)$。因此这个空间的维数是 $\dim G$。若只在每点指定切向量 $X_g$，不预先假设光滑，则左不变等式已推出 $X$ 光滑；
2. **对 Lie 括号封闭**：$X, Y$ 左不变，则 $[X,Y]$ 也左不变；
3. **$\mathfrak{g}$ 带 Lie 代数结构**：定义 $[v,w] := [\tilde v,\tilde w]_{e}$，则 $(\mathfrak{g},[\cdot,\cdot])$ 是 Lie 代数，叫 $G$ 的 **Lie 代数**，记作 $\operatorname{Lie}(G)$，且 $\dim\mathfrak{g} = \dim G$。

光滑群同态在这些 Lie 代数之间诱导的映射见 `prop.lie-group-hom-differential`。

> 续见 [nodes/prop.left-invariant-fields.4.md](./prop.left-invariant-fields.4.md)
