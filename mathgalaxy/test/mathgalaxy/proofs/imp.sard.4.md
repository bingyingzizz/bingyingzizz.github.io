# 有限阶 Sard 定理：切片、平坦点集上的复合与降维
`imp.sard` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.tonelli` Tonelli 定理 + `def.null-set` 零集 → `thm.sard` Sard 定理

域是低一维欧氏空间中的开集，切片的光滑度满足 $k\ge\max(1,(n-1)-(m-1)+1)$，由归纳其临界值集零测。新坐标邻域的临界集在开集中相对闭，是可数个紧集之并，故其像为 Borel 集。该像的每个切片就是相应切片映射的临界值集，Tonelli 定理给出整个像零测。

> 续见 proofs/imp.sard.5.md
