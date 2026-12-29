# 流形间的浸入与淹没　`def.manifold-immersion`　·　说明
根 `../`

取 $N$ 为 $\mathbb R^n$ 的开集、$M=\mathbb R^m$，就回到 `def.submersion-immersion` 中的光滑情形。那里只要求 $C^1$ 正则性。

单射浸入未必是嵌入。取无理数 $\alpha$，映射 $t\mapsto(e^{2\pi it},e^{2\pi i\alpha t})$ 是 $\mathbb R\to\mathbb T^2$ 的单射浸入，但不是到像的同胚：取趋于无穷的正整数序列 $q_j$ 使 $q_j\alpha$ 到整数的距离趋于零（无理旋转的逼近性质），则像点趋于单位元，而 $q_j$ 不趋于零。反过来，$t\mapsto t^3$ 是 $\mathbb R$ 的自同胚，在零点却不是浸入。

浸入和淹没在适当坐标中分别是包含和投影，见 `prop.immersion-local-form`。
