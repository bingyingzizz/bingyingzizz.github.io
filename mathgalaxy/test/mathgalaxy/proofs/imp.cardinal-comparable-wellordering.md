# 用 Hartogs 序数排除一个单射方向
`imp.cardinal-comparable-wellordering` · 推出 · strong 边 · 根 `../`

`thm.cardinal-comparable` 基数可比定理 + `thm.hartogs` Hartogs 定理 → `thm.wellordering` 良序定理

设任意两个集合的基数都可比较。对给定集合 $A$，由 `thm.hartogs` 取不能单射进 $A$ 的序数 $\aleph(A)$。可比性只留下单射 $j:A\to\aleph(A)$。令 $x\preceq y$ 当且仅当 $j(x)=j(y)$ 或 $j(x)\in j(y)$。由单射性和 $\aleph(A)$ 上的隶属关系是严格全序，这给出 $A$ 上的全序。任一非空子集的像在 $\aleph(A)$ 中有最小元，其唯一原像便是该子集的最小元。故 $A$ 可良序化。此论证未使用选择公理。
