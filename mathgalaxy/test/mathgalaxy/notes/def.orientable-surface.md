# R³ 中的可定向曲面　`def.orientable-surface`　·　说明
根 `../`

**为什么整体坐标卡的像自动可定向**：$n = (r_{u}\times r_{v})/\lVert r_{u}\times r_{v}\rVert$ 是整体单位法向（**前提**：$r$ 是到其像的同胚且满足上述 $C^2$ 坐标卡条件 —— 单张参数化不够，去掉边界的 Möbius 带的标准参数式也满足 $r_{u}\times r_{v} \ne 0$，像却不可定向）。所以「不可定向」只可能发生在需要多张卡拼、且有反向识别的曲面上 —— 定向是**整体**性质，不是逐点性质（每点都有两个法向可选，难处在于选得一致）。

**应用**：闭连通定向光滑嵌入曲面有整体 Gauss 映射 $n:S\to S^2$。Kronecker 的度数积分公式给出 $\int_S K\,\mathrm dA=4\pi\deg(n)$（外引 Petersen §2，p.300；此处的度由两闭连通定向曲面的顶维同调定向类定义，非仅球面自映射）。有向 Stokes 定理及 `thm.gauss-bonnet` 也使用相容的边界定向。

> 续见 notes/def.orientable-surface.2.md
