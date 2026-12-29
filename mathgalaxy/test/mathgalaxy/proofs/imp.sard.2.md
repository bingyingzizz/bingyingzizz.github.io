# 有限阶 Sard 定理：切片、平坦点集上的复合与降维
`imp.sard` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.tonelli` Tonelli 定理 + `def.null-set` 零集 → `thm.sard` Sard 定理

**按定义域维数归纳。** 零维定义域的像至多一点。设对所有更低维定义域及任意正目标维数结论成立。记 $C=\{x:\operatorname{rank}Df(x)<m\}$，$C_i$ 为 $i$ 阶平坦点集，则
$$C=(C\setminus C_1)\cup\bigcup_{i=1}^{k-1}(C_i\setminus C_{i+1})\cup C_k.$$
这些导数条件定义的 $C,C_i$ 在 $U$ 中相对闭。各局部论证只需取可数个邻域，因为欧氏空间有可数基。

> 续见 proofs/imp.sard.3.md
