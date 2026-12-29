# 缩并的良定义性与运算律　`prop.tensor-contraction-laws`　·　续页（第 2 页）
[在星图里打开](../#n=prop.tensor-contraction-laws)　·　第 1 页 [nodes/prop.tensor-contraction-laws.md](./prop.tensor-contraction-laws.md)

## 陈述（续）
设 $T,S$ 是 $M$ 上的光滑 $(r,s)$ 型张量场，$r,s\ge1$，$\mathrm C^i_{\ j}$ 是第 $i$ 个上标与第 $j$ 个下标的缩并。
1. **与基无关。** 在每点 $p$，把定义式中的坐标基与对偶基换成 $T_pM$ 的任意一组基与它的对偶基，所得的值不变。因此各图卡中的公式在重叠处一致，$\mathrm C^i_{\ j}T$ 是光滑的 $(r-1,s-1)$ 型张量场。
2. **线性。** 对光滑函数 $f$，有 $\mathrm C^i_{\ j}(fT+S)=f\,\mathrm C^i_{\ j}T+\mathrm C^i_{\ j}S$。
3. **次序无关。** 选定 $T$ 的两对互不重叠的上下槽位，先缩并哪一对，最后结果都相同。
4. **与拉回相容。** 设 $F:N\to M$ 是局部微分同胚，按 `def.tensor-pullback` 取拉回。则 $F^*(\mathrm C^i_{\ j}T)=\mathrm C^i_{\ j}(F^*T)$。

> 续见 [nodes/prop.tensor-contraction-laws.3.md](./prop.tensor-contraction-laws.3.md)
