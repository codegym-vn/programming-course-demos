// Thói quen Go đối chiếu với Python. Kết quả so với mong-doi.txt
package main

import (
	"errors"
	"fmt"
	"math"
)

type Nguon interface{ Doc() []int }

// Gia không khai báo gì về Nguon, vẫn dùng được vì có đúng phương thức
type Gia struct{}

func (Gia) Doc() []int { return []int{5, 6} }

func tong(n Nguon) int {
	t := 0
	for _, x := range n.Doc() {
		t += x
	}
	return t
}

type GiaoDich struct {
	Ma   string
	Tien int
}

func chia(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("chia cho 0")
	}
	return a / b, nil
}

func main() {
	bay := -7
	fmt.Println("chia, dư:", bay/2, bay%3, "7/2", 7/2)
	fmt.Println("math.Round(2.5):", math.Round(2.5))

	s := []int{1, 2}
	t := s
	t[0] = 9
	fmt.Println("gán slice:", s)
	x := [2]int{1, 2}
	y := x
	y[0] = 9
	fmt.Println("gán array:", x, y)

	var hs []func() int
	for i := 0; i < 3; i++ {
		hs = append(hs, func() int { return i })
	}
	fmt.Println("closure for:", hs[0](), hs[1](), hs[2]())

	m := map[string]int{}
	v, co := m["x"]
	fmt.Println("khoá thiếu:", v, co)
	fmt.Println("struct ==:", GiaoDich{"A", 1} == GiaoDich{"A", 1})

	_, err := chia(1, 0)
	fmt.Println("lỗi là giá trị:", err)
	fmt.Println("interface ngầm:", tong(Gia{}))

	xong := make(chan string)
	go func() { xong <- "đã chạy" }()
	fmt.Println("goroutine tự chạy:", <-xong)
}
