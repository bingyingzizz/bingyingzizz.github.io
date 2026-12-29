# 有限阶 Sard 定理：切片、平坦点集上的复合与降维
`imp.sard` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.tonelli` Tonelli 定理 + `def.null-set` 零集 → `thm.sard` Sard 定理

**中间各层。** 在 $C_i\setminus C_{i+1}$ 的点附近，有某个 $i$ 阶偏导数 $w$ 在 $C_i$ 上为零且在该点梯度非零。以 $w$ 替换一个坐标，由逆映射定理，局部零集可由 $C^{k-i}$ 映射 $g:W\subseteq\mathbb R^{n-1}\to U$ 参数化。此处 $k\ge2$，故 $n\ge2$。将相对闭集 $g^{-1}(C_i)$ 以可数个紧集穷尽。在每个非空紧集 $A$ 上用 `lem.kneser-glaeser-compact` 取 $s=i$，得到与 

> 续见 proofs/imp.sard.6.md
