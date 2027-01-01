# 在单位元处求值，再用推前与括号可交换
`imp.mf-left-invariant` · 推出 · strong 边 · 根 `../`

`def.left-invariant-field` 左不变向量场 + `def.lie-group` Lie 群 + `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数 + `prop.differential-chain-rule` 切映射的链式法则 + `def.lie-bracket` Lie 括号 + `prop.related-vector-fields` 相关向量场的括号 + `def.lie-algebra-of-group` Lie 群的 Lie 代数 → `prop.left-invariant-fields` 左不变场的求值与括号

$$\tilde v_{gh} = \mathrm{d}\bigl(L_{g} \circ L_{h}\bigr)_{e}(v) = \mathrm{d}(L_{g})_{h}\bigl(\mathrm{d}(L_{h})_{e}(v)\bigr) = \mathrm{d}(L_{g})_{h}(\tilde v_{h}),$$

故 $\tilde v$ 满足左不变等式，且 $\tilde v_e=v$。

**光滑性。** 取光滑曲线 $c:(-\varepsilon,\varepsilon)\to G$ 满足 $c(0)=e$、$c'(0)=v$。对开集 $W\subseteq G$ 上的光滑函数 $f$ 和 $g\in W$，

$$(\tilde v f)(g)=\left.\frac{\partial}{\partial t}\right|_{t=0}f\bigl(g\,c(t)\bigr).$$

> 续见 proofs/imp.mf-left-invariant.3.md
