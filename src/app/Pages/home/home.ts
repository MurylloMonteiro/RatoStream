import { Component } from '@angular/core';
import { Header } from "../../Components/header/header";
import { ShowMovie } from '../../Components/show-movie/show-movie';
import { RowMoveis } from "../../Components/row-moveis/row-moveis";

@Component({
  selector: 'app-home',
  imports: [Header, ShowMovie, RowMoveis],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
