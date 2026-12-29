# 局部平凡化　`def.local-trivialization`　·　说明
根 `../`

局部平凡化用同一模型刻画邻域上所有纤维。

`def.topological-fiber-bundle` / `def.topological-vector-bundle` / `def.principal-bundle` / `def.covering-space` / `def.tangent-bundle` / `def.bundle-section` 都涉及局部乘积 $U\times F$。

**定义本身是拓扑的**：同胚就够了，不需要光滑。光滑丛的对应情形见 `def.fiber-bundle` 与 `def.vector-bundle`。

**它和截面的关系**：局部平凡化把丛上的一块摊平之后，丛上的问题就都变回底空间上的「一族函数 / 一族向量」—— 截面的局部表示 $\sigma : U\to\mathbb{R}^{k}$（`def.bundle-section`）就是这么得来的。

⚠️ **局部平凡 $\ne$ 平凡**：全空间未必等于 $B\times F$。覆叠空间（$F$ 离散）、切丛都可能局部平凡却不整体平凡 —— 「扭」由转移函数 $g_{\alpha\beta}$ 记（`def.transition-function`）。

同一区域上的平凡化未必唯一。两个平凡化之间的坐标变换保持底点，并在各个纤维上给出自同胚。
