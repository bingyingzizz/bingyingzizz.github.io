# 亚纯函数　`def.entire-meromorphic`　·　说明
根 `../`

局部商表示见 `prop.meromorphic-quotient`，球面上的分类见 `prop.sphere-meromorphic-rational`。有界整函数另见 `def.entire-function` 中的性质。

⭐ 例子：$1/\sin z$（极点在 $k\pi$）、$\tan z$、$\Gamma$ 函数（极点在 $0, -1, -2, \ldots$）。

⚠ 本性奇点**不算**亚纯：$e^{1/z}$ 在 $0$ 附近的行为不是极点，所以 $e^{1/z}$ 在含 $0$ 的区域上不是亚纯的。亚纯要求每个坏点都是极点。

极点可以向区域的边界聚集。例如 $1/\sin(1/z)$ 在穿孔平面上亚纯，极点趋向被删去的原点。

极点处 Laurent 展开的负幂项只有有限个。定义域为整平面又没有极点时，亚纯函数就是 `def.entire-function`。
