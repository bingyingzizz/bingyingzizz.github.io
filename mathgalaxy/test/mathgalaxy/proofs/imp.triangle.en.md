# imp.triangle · implication · reviewed translation

prop.abs-properties + prop.order-rules + thm.induction ⇒ thm.triangle

Basic Absolute-Value Estimates and Order Preservation under Addition

By the algebraic properties of absolute value, $-|x|\le x\le |x|$ and $-|y|\le y\le |y|$. Adding the two inequalities using order preservation under addition gives

$$-(|x|+|y|)\le x+y\le |x|+|y|.$$

Set $c=|x|+|y|\ge0$; by the equivalent condition $|t|\le c\iff-c\le t\le c$, we obtain $|x+y|\le |x|+|y|$.

Replacing $x$ by $x-y$ gives $|x|-|y|\le |x-y|$. Interchanging $x,y$ and using $|-t|=|t|$ gives $|y|-|x|\le |x-y|$. Applying the equivalent absolute-value condition once again yields the reverse triangle inequality.

> continued in proofs/imp.triangle.en.2.md
