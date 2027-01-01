# imp.f-shriek-base-change · implication · stale translation

**仿射直线。** 对 $p:C\to D=C[T]$，采用 `lem.shriek-affine-line`。这里仅引用命题 11.4 证明中的多项式计算。$C\to C[T]$ 来自 $\mathbb Z\to\mathbb Z[T]$ 的基变换，后者平坦，故满足模型的 Tor 条件。令 $Q_C=C((T^{-1}))/C[T]$。紧支撑推前由与 $Q_C[-1]$ 在 $(D,C)_\blacksquare$ 上作导出张量积给出。该计算给出
$$p^!M\simeq p^*M[1],\qquad p^!C\simeq\underline{\operatorname{RHom}}_C(Q_C,C)[1]\simeq D[1].$$
这里的对偶用多项式与负次幂级数乘积的 $T^{-1}$ 系数配对。平坦基变换前后的求值映射都取同一幂次的系数，比较映射因此保持这套配对，故在 $C\to C'$ 后，比较把每个基向量 $T^j$ 送到同名基向量。于是两边同为 $C'[T][1]$，对一般 $M$ 再张量拉回即可。

> continued in proofs/imp.f-shriek-base-change.en.5.md
