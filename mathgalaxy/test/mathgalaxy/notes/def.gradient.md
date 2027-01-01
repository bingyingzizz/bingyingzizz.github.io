# 梯度　`def.gradient`　·　说明
根 `../`

存在唯一性与方向导数的关系见 `prop.gradient-directions`。换一个内积后，表示同一微分的梯度也可能改变。

**光滑情形的关系。** 若 $f$ 在欧氏开集上光滑，把标准内积看作标准黎曼度量，则这里的梯度正是 `def.riemannian-gradient` 在该点的值；两者都由同一个微分与标准内积唯一确定。其坐标公式见 `prop.riemannian-gradient-well-defined`。这里原定义只需 $f$ 在 $a$ 可微，未要求在整个开集光滑，因此这一推广关系只在光滑情形下使用。
